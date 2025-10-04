import React from 'react'
import Homes from './pages/Homes';
import UserContext from './context/UserContext'
import { ToastContainer } from "react-toastify"

function App() {
  return (
  <UserContext>
     <Homes/>
     <ToastContainer/>
  </UserContext>
   
  )
}

export default App;
