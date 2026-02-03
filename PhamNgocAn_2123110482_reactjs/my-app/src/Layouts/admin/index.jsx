import React, { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import config from '../../config';
const LayoutAdmin = () => {
  const navigate=useNavigate();
  useEffect(()=>{
  if(!config.ok)
  {
    navigate("/login");
  }
},[]);
  return (
    <>
    {/* day la trang index admin */}
    <Header/>
    <Nav/>
    <main className="myMain ">
    <Outlet/>
    </main>
    <Footer/>
</>
  )
}

export default LayoutAdmin
