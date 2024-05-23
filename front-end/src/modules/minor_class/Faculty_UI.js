import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'

const Faculty_UI = () => {

  const listMember = [
    {id: '1001', title: 'CCS112'},
    {id: '1002', title: 'CCS113'},
    {id: '1003', title: 'ITEW4'},
  ]

  return (
    <div className='App'>
      <Header 
        currentUsername = 'Joseph D. Cartagenas'
        userType = 'Faculty No'
      />
      <MainContent />
      <Footer />
      <SideBar 
        listHeader = 'My Courses'
        listMember = {listMember}
      />
    </div>
  )
}

export default Faculty_UI