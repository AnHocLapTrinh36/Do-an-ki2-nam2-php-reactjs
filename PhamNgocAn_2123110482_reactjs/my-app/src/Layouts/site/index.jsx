import React from 'react'
import { Outlet } from 'react-router'
import Header from './Header'
import Nav from './Nav';
import Footer from './Footer';

const LayoutSite = () => {
  return (
    <>
          <Header/>
          <Nav/>
          <main className="myMain">
          <Outlet/>
          </main>
          <Footer/>
    </>
  )
}

export default LayoutSite
