
import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'
import '../styles/Table.css'


const Admin_UI = () => {

  return (
    <div className='App'>
      <Header 
        currentUsername='Dr. Kathleen Equial'
        userType='Admin No'
        type='admin'
        logoutPath='/admin/login/'
      />  
      <MainContent/>    
      <Footer />
      <SideBar 
        listHeader='My Faculty Member'
        type='admin'
      />
   
    </div>
  );
}

export default Admin_UI;
