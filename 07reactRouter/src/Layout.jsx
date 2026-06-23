// we have created this file because we are adding header and footer as like as in App.jsx first header then 
// in last footer and in middle we want change to be handle dynamically using outlet 

import React from 'react'
import Header from "./components/Header/Header";
import {Outlet} from 'react-router-dom'
import Footer from './components/Footer/Footer'; 

function Layout() {
  return (
    <div>

   <Header/>
   <Outlet/>
   <Footer/>   
    </div>
  )
}

export default Layout
