import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from '../Pages/Login'
import AdminHome from '../Pages/AdminHome'
import UserHome from '../Pages/UserHome'

function Routing() {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Login/>}/>
            <Route path="/user" element={<UserHome/>}/>
            <Route path="/admin" element={<AdminHome/>}/>
        
        </Routes>
    </div>
  )
}

export default Routing;