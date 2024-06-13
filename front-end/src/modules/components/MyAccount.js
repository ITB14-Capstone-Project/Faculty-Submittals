// import React, { useState } from 'react';
import '../styles/MyAccount.css';
import sampleImage from '../images/boy-sample-image.png'

const MyAccount = () => {
  const personalInfo = {
    facultyNumber: '123123123',
    name: 'LANDER PELAGIO',
    sex: 'MALE',
    civilStatus: 'SINGLE',
    nationality: 'FILIPINO',
    religion: 'IV-A',
    dateOfBirth: 'JUNE 14, 1999',
    placeOfBirth: 'CABUYAO, LAGUNA',
    residency: 'CABUYEÑO',
    profilePicture: sampleImage, 
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <img src={personalInfo.profilePicture} alt="Profile" className="profile-picture" />
          <h2>{personalInfo.name}</h2>
          <p className="profile-role">Faculty Member</p>
        </div>
        <div className="profile-details">
          <div className="profile-row">
            <span className="profile-label">Faculty Number:</span>
            <span className="profile-value">{personalInfo.facultyNumber}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Sex:</span>
            <span className="profile-value">{personalInfo.sex}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Civil Status:</span>
            <span className="profile-value">{personalInfo.civilStatus}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Nationality:</span>
            <span className="profile-value">{personalInfo.nationality}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Religion:</span>
            <span className="profile-value">{personalInfo.religion}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Date of Birth:</span>
            <span className="profile-value">{personalInfo.dateOfBirth}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Place of Birth:</span>
            <span className="profile-value">{personalInfo.placeOfBirth}</span>
          </div>
          <div className="profile-row">
            <span className="profile-label">Residency:</span>
            <span className="profile-value">{personalInfo.residency}</span>
          </div>
        </div>
        <button className="update-profile-button">Update Profile</button>
      </div>
    </div>
  );
};

export default MyAccount;
