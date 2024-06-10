import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'




const Faculty_UI = () => {

  const listMember = [
    {id: '1001', path: 'courses/ccs112', title: 'CCS112'},
    {id: '1002', path: 'courses/ccs113', title: 'CCS113'},
    {id: '1003', path: 'courses/itew4', title: 'ITEW4'},
  ]

  return (
    <div className='App'>
      <Header 
        currentUsername = 'Lander B. Pelagio'
        userType = 'Faculty No'
        type='faculty'
        logoutPath='/faculty/login/'
      />
      <MainContent />
      <Footer />
      <SideBar 
        listHeader = 'My Courses'
        listMember = {listMember}
        type='faculty'
      />

      
    </div>
  )
}

export default Faculty_UI