import Button from '@mui/material/Button';
import React from 'react';
import styled from 'styled-components';
import { collection, addDoc } from "firebase/firestore";
import {db} from '../firebase';
import { serverTimestamp } from "firebase/firestore";
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase';


export default function ChatInput({channelName, channelId, chatRef}) {

    const [input, setInput] = React.useState('');
    const [user] = useAuthState(auth);
    const sendMessage = (e) => {
        e.preventDefault(); 
        if (!channelId) {
            return false;
        }

        addDoc(collection(db, "rooms", channelId, "messages"), {
            message: input,
            timestamp: serverTimestamp(),
            user : user.displayName,
            userImage: user.photoURL,
        });

        chatRef?.current?.scrollIntoView({
            behavior: "smooth",
        });

        setInput('');
}
  return (
    <ChatInputContainer>
      <form>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Message #${channelName} `} />
        <Button hidden type="submit" onClick = {sendMessage}>Send</Button>
      </form>
    </ChatInputContainer>
  )
}

const ChatInputContainer = styled.div`
  border-radius: 20px; 
  > form {
    position: relative;
    display: flex;
    justify-content: center;
  }
  > form > input {
    position: fixed;
    bottom: 30px;
    width: 60%;
    border: 1px solid gray;
    border-radius: 3px;
    padding: 20px;
    outline: none;
  }
    > form > button {
        display: none !important;
    }
`;