import React from 'react'
import Footer from './minor_class/components/Footer';
import Header from './minor_class/components/Header'
import MainContent from './minor_class/components/MainContent';
import SideBar from './minor_class/components/SideBar';

const Faculty = () => {

  return (
    <div className='App'>
        <Header />
        <MainContent />
        <Footer />
        <SideBar />
    </div>
  )
}

export default Faculty