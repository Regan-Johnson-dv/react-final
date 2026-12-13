import React from 'react'
import Footer from './Footer'
import { Outlet } from 'react-router'
import Nav from './Nav'

function Layout() {
  return (
    <>
    <Nav/>
    <Outlet />
    <Footer />
    </>
  )
}

export default Layout