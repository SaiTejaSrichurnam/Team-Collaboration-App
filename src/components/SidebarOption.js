import React from 'react'
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { enterRoom } from '../feature/appSlice';
import {db} from '../firebase';
import { collection, addDoc } from "firebase/firestore";

export default function SidebarOption({ Icon, title, addChannelOption, id }) {
    
    const dispatch = useDispatch();

    const selectChannel = () => {
        if (id)
        dispatch(enterRoom({
            roomId: id
        }))

    }
    const addChannel = async () => {
        const channelName = prompt("Please enter the channel name");

        if (channelName) {
           await addDoc(collection(db, "rooms"), {
                name: channelName,
            })
        }
    }

  return (
    <SidebarOptionContainer
      onClick={addChannelOption ? addChannel : selectChannel}
    >
      {Icon && <Icon fontSize="small" style={{ padding: "10px" }} />}
      {Icon ? <h3>{title}</h3> : 
      (
        <SidebarOptionChannel>
          <span>#</span> {title}
        </SidebarOptionChannel>
      )
      }
    </SidebarOptionContainer>
  )
}

const SidebarOptionContainer = styled.div`
  display: flex;
  align-items: center;
  font-size: 12px;
  padding-left: 2px;
  cursor: pointer;

  :hover {
    opacity: 0.9;
    background-color: #340e36;
  }
    > h3 {
      font-weight: 500;
    }
    > h3 > span {
      padding: 15px;
    }
`;

const SidebarOptionChannel = styled.h3`
  padding: 10px 0;
  font-weight: 300;
`;