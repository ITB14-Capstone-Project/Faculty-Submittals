import React from 'react';
import MyAccountCSS from '../styles/MyAccount.module.css';
import sampleImage from '../images/boy-sample-image.png';
import { useCurrentLoggedIn } from '../hooks/useCurrentLoggedIn';

const MyAccount = () => {
  const{ userProfile } = useCurrentLoggedIn();

  const facultyMemberAccount = {
    facultyNumber: userProfile.number,
    name: userProfile.currentUsername,
    sex: userProfile.gender,
    civilStatus: userProfile.civilStatus,
    nationality: userProfile.nationality,
    religion: userProfile.religion,
    dateOfBirth: userProfile.dateofBirth,
    placeOfBirth: userProfile.placeofBirth,
    residency: userProfile.residency,
    profilePicture: sampleImage
  };

  const adminAccounts = {
    departmentChair: {
      adminID: userProfile.number,
      name: userProfile.currentUsername,
      sex: userProfile.gender,
      civilStatus: userProfile.civilStatus,
      nationality: userProfile.nationality,
      religion: userProfile.religion,
      dateOfBirth: userProfile.dateofBirth,
      placeOfBirth: userProfile.placeofBirth,
      residency: userProfile.residency,
      profilePicture: sampleImage
    },
    dean: {
      adminID: userProfile.number,
      name: userProfile.currentUsername,
      sex: userProfile.gender,
      civilStatus: userProfile.civilStatus,
      nationality: userProfile.nationality,
      religion: userProfile.religion,
      dateOfBirth: userProfile.dateofBirth,
      placeOfBirth: userProfile.placeofBirth,
      residency: userProfile.residency,
      profilePicture: sampleImage
    },
    secretary: {
      adminID: userProfile.number,
      name: userProfile.currentUsername,
      sex: userProfile.gender,
      civilStatus: userProfile.civilStatus,
      nationality: userProfile.nationality,
      religion: userProfile.religion,
      dateOfBirth: userProfile.dateofBirth,
      placeOfBirth: userProfile.placeofBirth,
      residency: userProfile.residency,
      profilePicture: sampleImage
    }
  };

  let accountDetails = {};
  if (localStorage.getItem('Role') === 'faculty') {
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
          <h2>{localStorage.getItem('Role') === 'faculty' ? accountDetails.name : accountDetails.name}</h2>
          <p className={MyAccountCSS["profile-role"]}>{localStorage.getItem('Role') === 'faculty' ? 'Faculty' : 'Admin'}</p>
        </div>
        <div className={MyAccountCSS["profile-details"]}>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>{localStorage.getItem('Role') === 'faculty' ? 'Faculty Number:' : 'Admin ID:'}</span>
            <span className={MyAccountCSS["profile-value"]}>{localStorage.getItem('Role') === 'faculty' ? accountDetails.facultyNumber || '--' : accountDetails.adminID || '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Sex:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.sex ? accountDetails.sex : '--' }</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Civil Status:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.civilStatus ? accountDetails.civilStatus : '--' }</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Nationality:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.nationality ? accountDetails.nationality : '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Religion:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.religion ? accountDetails.nationality : '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Date of Birth:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.dateOfBirth ? accountDetails.dateOfBirth : '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Place of Birth:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.placeOfBirth ? accountDetails.placeOfBirth : '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Residency:</span>
            <span className={MyAccountCSS["profile-value"]}>{accountDetails.residency ? accountDetails.residency : '--'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAccount;
