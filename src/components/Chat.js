import React, { useEffect } from 'react'
import styled from 'styled-components';
import StarBorder from '@mui/icons-material/StarBorder';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useSelector } from 'react-redux';
import { selectRoomId } from '../feature/appSlice';
import { useDocument, useCollection } from 'react-firebase-hooks/firestore';
import ChatInput from './ChatInput';
import {db} from '../firebase';
import { doc, collection, query, orderBy } from "firebase/firestore";
import { useRef } from 'react';
import Message from './Message';

export default function Chat() {
    const chatRef = useRef(null);
    const roomId = useSelector(selectRoomId);
    const [roomDeatails] = useDocument(
        roomId && doc(db, "rooms", roomId));
    const [roomMessages, loading] = useCollection(
        roomId && query(collection(db, "rooms", roomId, "messages"), orderBy("timestamp", "asc"))
    );

    useEffect(() => {
        chatRef?.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [roomId, loading]);

  return (
    <ChatContainer>
      {roomDeatails && roomMessages && (
        <>
      <Header>
        <HeaderLeft>
            <h4> <strong>#{roomDeatails?.data().name}</strong></h4>
            <StarBorder />
        </HeaderLeft>

        <HeaderRight>
            <p>
                <InfoOutlinedIcon /> Details
            </p>
        </HeaderRight>
      </Header>   
      <ChatMessages>
        {roomMessages?.docs.map((doc) => {
            const {message, timestamp, user, userImage} = doc.data();
            return (
                <Message 
                key={doc.id}
                message={message}
                timestamp={timestamp}
                user={user}
                userImage={userImage}
                />
            );
        }) }
        <ChatBottom ref={chatRef}/>
      </ChatMessages>
      <ChatInput chatRef={chatRef} channelName={roomDeatails?.data().name} channelId={roomId} />
      </>
      )}
        
    </ChatContainer>
  )
}

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid lightgray;
`;

const ChatBottom = styled.div`
  padding-bottom: 200px;
`;


const HeaderLeft = styled.div`
    display: flex;
    align-items: center;
  > h4 {
    display: flex;
    text-transform: lowercase;
    margin-right: 10px;
  }
    > h4 > .MuiSvgIcon-root {
        margin-left: 20px;
        font-size: 18px;
    }
`;

const HeaderRight = styled.div`
    > p {
        display: flex;
        align-items: center;
        font-size: 14px;
    }
    > p > .MuiSvgIcon-root {
        margin-right: 5px !important;
        font-size: 16px;
    }
`;

const ChatMessages = styled.div`
  margin-top: 20px;
  `;

const ChatContainer = styled.div`
  flex: 0.7;
  flex-grow: 1;
  overflow-y: scroll;
  margin-top: 60px;
`;