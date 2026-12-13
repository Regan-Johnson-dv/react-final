import React from 'react'
import Footer from './Footer'
import { Outlet } from 'react-router'
import Nav from './Nav'

function Layout({search, setSearch}) {
  return (
    <>
    <Nav setSearch={setSearch}/>
    <Outlet context={{ search }}/>
    <Footer />
    </>
  )
}

export default Layout