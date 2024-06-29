import '../styles/MyAccount.css';
import sampleImage from '../images/boy-sample-image.png'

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

  const departmentChairAccount = {
    adminID: '123123123',
    name: 'DEPARTMENT CHAIR',
    sex: 'FEMALE',
    civilStatus: 'SINGLE',
    nationality: 'FILIPINO',
    religion: 'IV-A',
    dateOfBirth: 'JUNE 14, 1999',
    placeOfBirth: 'CABUYAO, LAGUNA',
    residency: 'CABUYEÑO',
    profilePicture: sampleImage
  };

  const deanAccount = {
    adminID: '123123123',
    name: 'DEAN',
    sex: 'FEMALE',
    civilStatus: 'SINGLE',
    nationality: 'FILIPINO',
    religion: 'IV-A',
    dateOfBirth: 'JUNE 14, 1999',
    placeOfBirth: 'CABUYAO, LAGUNA',
    residency: 'CABUYEÑO',
    profilePicture: sampleImage
  };

  const secretaryAccount = {
    adminID: '123123123',
    name: 'SECRETARY',
    sex: 'MALE',
    civilStatus: 'SINGLE',
    nationality: 'FILIPINO',
    religion: 'IV-A',
    dateOfBirth: 'JUNE 14, 1999',
    placeOfBirth: 'CABUYAO, LAGUNA',
    residency: 'CABUYEÑO',
    profilePicture: sampleImage
  };

  const accountDetails = props.userType === 'faculty member' ? facultyMemberAccount :
    localStorage.getItem('Role') === 'departmentChair' ? departmentChairAccount :
    localStorage.getItem('Role') === 'dean' ? deanAccount :
    localStorage.getItem('Role') === 'secretary' && secretaryAccount;

  return (
    <>
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
            <img src={accountDetails.profilePicture} alt="Profile" className="profile-picture" />
            <h2>{props.userType === 'faculty member' ? accountDetails.facultyNumber : accountDetails.adminID}</h2>
            <p className="profile-role">{props.userType === 'faculty member' ? 'Faculty Member' : 'Admin'}</p>
          </div>
          <div className="profile-details">
            <div className="profile-row">
              <span className="profile-label">{props.userType === 'faculty member' ? 'Faculty' : 'Admin'} Number:</span>
              <span className="profile-value">{accountDetails.name}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Sex:</span>
              <span className="profile-value">{accountDetails.sex}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Civil Status:</span>
              <span className="profile-value">{accountDetails.civilStatus}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Nationality:</span>
              <span className="profile-value">{accountDetails.nationality}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Religion:</span>
              <span className="profile-value">{accountDetails.religion}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Date of Birth:</span>
              <span className="profile-value">{accountDetails.dateOfBirth}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Place of Birth:</span>
              <span className="profile-value">{accountDetails.placeOfBirth}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Residency:</span>
              <span className="profile-value">{accountDetails.residency}</span>
            </div>
          </div>
          <button className="update-profile-button">Update Profile</button>
        </div>
      </div>
    </>
  );
};

export default MyAccount;
