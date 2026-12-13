import React from 'react'
import Footer from './Footer'
import { Outlet } from 'react-router'
import Nav from './Nav'

function Layout({search, onSearch}) {
  return (
    <>
    <Nav onSearch={onSearch}/>
    <Outlet context={{ search }}/>
    <Footer />
    </>
  )
}

export default Layout