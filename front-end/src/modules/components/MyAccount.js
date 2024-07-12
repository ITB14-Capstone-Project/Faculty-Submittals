import React from 'react';
import MyAccountCSS from '../styles/MyAccount.module.css';
import sampleImage from '../images/boy-sample-image.png';

const MyAccount = (props) => {
  const facultyMemberAccount = {
    facultyNumber: '123123123',
    name: 'LANDER PELAGIO',
    sex: 'MALE',
    civilStatus: 'SINGLE',
    nationality: 'FILIPINO',
    religion: 'IV-A',
    dateOfBirth: 'JUNE 14, 1999',
    placeOfBirth: 'CABUYAO, LAGUNA',
    residency: 'CABUYEÑO',
    profilePicture: sampleImage
  };

  const adminAccounts = {
    departmentChair: {
      adminID: '456456456',
      name: 'LUVIM EUSEBIO',
      sex: 'FEMALE',
      civilStatus: 'SINGLE',
      nationality: 'FILIPINO',
      religion: 'IV-A',
      dateOfBirth: 'JUNE 14, 1999',
      placeOfBirth: 'CABUYAO, LAGUNA',
      residency: 'CABUYEÑO',
      profilePicture: sampleImage
    },
    dean: {
      adminID: '789789789',
      name: 'GIMA MONTECILLO',
      sex: 'FEMALE',
      civilStatus: 'SINGLE',
      nationality: 'FILIPINO',
      religion: 'IV-A',
      dateOfBirth: 'JUNE 14, 1999',
      placeOfBirth: 'CABUYAO, LAGUNA',
      residency: 'CABUYEÑO',
      profilePicture: sampleImage
    },
    secretary: {
      adminID: '1010101010',
      name: 'GIA GAVIOLA',
      sex: 'MALE',
      civilStatus: 'SINGLE',
      nationality: 'FILIPINO',
      religion: 'IV-A',
      dateOfBirth: 'JUNE 14, 1999',
      placeOfBirth: 'CABUYAO, LAGUNA',
      residency: 'CABUYEÑO',
      profilePicture: sampleImage
    }
  };

  let accountDetails = {};
  if (localStorage.getItem('Role') === 'faculty member') {
    accountDetails = facultyMemberAccount;
  } else {
    const localStorageRole = localStorage.getItem('Role');
    switch (localStorageRole) {
      case 'departmentChair':
        accountDetails = adminAccounts.departmentChair;
        break;
      case 'dean':
        accountDetails = adminAccounts.dean;
        break;
      case 'secretary':
        accountDetails = adminAccounts.secretary;
        break;
      default:
        break;
    }
  }

  return (

    <div className={MyAccountCSS["profile-container"]}>
     <div className={MyAccountCSS["profile-card"]}>
        <div className={MyAccountCSS["profile-header"]}>
          <img src={accountDetails.profilePicture} alt="Profile" className={MyAccountCSS["profile-picture"]} />
          <h2>{localStorage.getItem('Role') === 'faculty member' ? accountDetails.name : accountDetails.name}</h2>
          <p className={MyAccountCSS["profile-role"]}>{localStorage.getItem('Role') === 'faculty member' ? 'Faculty Member' : 'Admin'}</p>
        </div>
        <div className={MyAccountCSS["profile-details"]}>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>{localStorage.getItem('Role') === 'faculty member' ? 'Faculty Number:' : 'Admin ID:'}</span>
            <span className={MyAccountCSS["profile-value"]}>{localStorage.getItem('Role') === 'faculty member' ? accountDetails.facultyNumber : accountDetails.adminID}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Sex:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.sex}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Civil Status:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.civilStatus}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Nationality:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.nationality}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Religion:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.religion}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Date of Birth:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.dateOfBirth}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Place of Birth:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.placeOfBirth}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Residency:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.residency}</span>
          </div>
        </div>
        <button className={MyAccountCSS["update-profile-button"]}>Update Profile</button>
      </div>
    </div>
  );
};

export default MyAccount;
