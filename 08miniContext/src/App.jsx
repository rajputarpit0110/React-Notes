import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route ,Routes } from 'react-router-dom'
import Home from './component/Home'
import About from './component/About'
import Login from './component/Login'
import Profile from './component/Profile'
import { UserContextProvider } from "./context/UserContextProvider"

function App() {
  

  return (
    <userContextProvider>
      <h1>This is miniContext</h1>
      <Login/>
      <Profile/>
    </userContextProvider>
  )
}

export default App
