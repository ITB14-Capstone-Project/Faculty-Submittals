import React from 'react'
import Footer from './navigation/components/Footer';
import Header from './navigation/components/admin_Header';
import MainContent from './navigation/components/admin_MainContent';
import SideBar from './navigation/components/admin_SideBar';
const Admin_UI = () => {
  return (
    <div className='App'>
       <Header />
        <MainContent />
        <Footer />
        <SideBar />
    </div>
  )
}

export default Admin_UI
