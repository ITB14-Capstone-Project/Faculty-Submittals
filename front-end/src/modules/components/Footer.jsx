import React from 'react' // -- DO NOT REMOVE --
import DeptLogo from '../images/ccs-logo.png'
import UniLogo from '../images/pnc-logo.png'
import FooterCSS from '../styles/Footer.module.css'

const Footer = () => {
  return (
    <footer className={FooterCSS['footer']}>
        <div>
            <img src={DeptLogo} alt='DeptLogo'/>
            <span> | CCS Department: Document Submittals Monitoring System</span>
        </div>
        <div>
            <img src={UniLogo} alt='UniLogo'/>
            <span> | PnC(UC) Dangal ng Bayan, bringing pride and honor to the nation.</span>
        </div>
    </footer>
  )
}

export default Footer