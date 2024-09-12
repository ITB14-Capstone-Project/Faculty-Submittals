import React from 'react';
import MyAccountCSS from '../styles/MyAccount.module.css';
import { useCurrentLoggedIn } from '../hooks/useCurrentLoggedIn';

const MyAccount = () => {

  const{ userProfile } = useCurrentLoggedIn();

  const handleDateFormat = (date) => {

    const getDate = new Date(date);

    const months = ['January' , 'February' , 'March' , 'April' , 'May' , 'June' , 'July' , 'August' , 'September' , 'October' , 'November' , 'December'];

    const Month = months[getDate.getMonth()];

    const Day = getDate.getDate();

    const Year = getDate.getFullYear();

    return `${Month} ${Day} ${Year}`
  }

  return (

    <div className={MyAccountCSS["profile-container"]}>
     <div className={MyAccountCSS["profile-card"]}>
        <div className={MyAccountCSS["profile-header"]}>
          <img src={userProfile.image && `http://127.0.0.1:8000/storage/${userProfile.image}` } alt='profile' className={MyAccountCSS["profile-picture"]} />
          <h2>{ userProfile.currentUsername   }</h2>
          <p className={MyAccountCSS["profile-role"]}>{localStorage.getItem('Role') === 'faculty' ? 'Faculty' : 'Admin'}</p>
        </div>
        <div className={MyAccountCSS["profile-details"]}>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>{localStorage.getItem('Role') === 'faculty' ? 'Faculty Number:' : 'Admin ID:'}</span>
            <span className={MyAccountCSS["profile-value"]}>{userProfile.number || '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Sex:</span>
            <span className={MyAccountCSS["profile-value"]}>{ userProfile.gender || '--' }</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Civil Status:</span>
            <span className={MyAccountCSS["profile-value"]}>{userProfile.civilStatus || '--' }</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Nationality:</span>
            <span className={MyAccountCSS["profile-value"]}>{userProfile.nationality || '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Religion:</span>
            <span className={MyAccountCSS["profile-value"]}>{userProfile.religion || '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Date of Birth:</span>
            <span className={MyAccountCSS["profile-value"]}>{userProfile.dateofBirth ? handleDateFormat(userProfile.dateofBirth) :   '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Place of Birth:</span>
            <span className={MyAccountCSS["profile-value"]}>{userProfile.placeofBirth || '--'}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Residency:</span>
            <span className={MyAccountCSS["profile-value"]}>{ userProfile.residency || '--'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAccount;
