import Button from '@mui/material/Button';
import React from 'react'
import styled from 'styled-components';
import { auth, provider } from '../firebase';
import { signInWithPopup } from "firebase/auth";

export default function Login() {

    const signIn = (e) => {
        // sign in logic
        e.preventDefault();
        signInWithPopup(auth, provider)
        .catch((error) => alert(error.message));
    }

  return (
    <LoginContainer>
      <LoginInnerContainer>
        <img src="/TClogo.png" alt="Team Collaboration App logo" />
        <h1>Sign in to TCA</h1>
        <p>teamcollaborationapp.com</p>
        <Button onClick={signIn}>Sign in with Google</Button>
      </LoginInnerContainer>
    </LoginContainer>
  )
}

const LoginContainer = styled.div`
  display: grid;
  place-items: center;      
  height: 100vh;
  background-color: #f8f8f8;

`;

const LoginInnerContainer = styled.div`
    padding: 100px;
    text-align: center;
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
    > button {
        margin-top: 50px;
        text-transform: inherit !important;
        background-color: #0a8d48 !important;
        color: white !important;
    }
    > img {
        object-fit: contain;
        height : 100px;
        margin-bottom: 40px;
  }`;


