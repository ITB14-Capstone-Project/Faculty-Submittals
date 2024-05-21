import React from 'react'
import Footer from './navigation/components/Footer';
import Header from './navigation/components/Header'
import MainContent from './navigation/components/MainContent';
import SideBar from './navigation/components/SideBar';

const Faculty_UI = () => {

  return (
    <div className='App'>
        <Header />
        <MainContent />
        <Footer />
        <SideBar />
    </div>
  )
}

export default Faculty_UI