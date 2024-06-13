import React, { useState } from 'react';
import '../styles/UserManagement.css';
import sampleImage from '../images/boy-sample-image.png';

const UserManagement = () => {
  const [userList, setUserList] = useState([
    { id: '2001', image: sampleImage, name: 'Kathleen Equial', email: 'kathleen@example.com', facultyNumber: '123123123', sex: 'FEMALE', civilStatus: 'SINGLE', nationality: 'FILIPINO', religion: 'ROMAN CATHOLIC', dateOfBirth: 'March 5, 1990', placeOfBirth: 'Manila, Philippines', residency: 'Philippines' },
    { id: '2002', image: sampleImage, name: 'Alastair Ferrer', email: 'alastair@example.com', facultyNumber: '123123124', sex: 'MALE', civilStatus: 'MARRIED', nationality: 'FILIPINO', religion: 'CHRISTIAN', dateOfBirth: 'June 12, 1985', placeOfBirth: 'Cebu, Philippines', residency: 'Philippines' },
    { id: '2003', image: sampleImage, name: 'Lander Pelagio', email: 'lander@example.com', facultyNumber: '123123125', sex: 'MALE', civilStatus: 'SINGLE', nationality: 'FILIPINO', religion: 'MUSLIM', dateOfBirth: 'January 20, 1995', placeOfBirth: 'Davao, Philippines', residency: 'Philippines' }
  ]);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [previewModalIsOpen, setPreviewModalIsOpen] = useState(false);
  const [currentUserIndex, setCurrentUserIndex] = useState(null);
  const [currentUserInfo, setCurrentUserInfo] = useState({});

  const openModal = (userIndex) => {
    setCurrentUserIndex(userIndex);
    setCurrentUserInfo(userList[userIndex]);
    setModalIsOpen(true);
  };

  const openPreviewModal = (userIndex) => {
    setCurrentUserIndex(userIndex);
    setCurrentUserInfo(userList[userIndex]);
    setPreviewModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setPreviewModalIsOpen(false);
    setCurrentUserIndex(null);
    setCurrentUserInfo({});
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCurrentUserInfo({ ...currentUserInfo, [name]: value });
  };

  const saveChanges = () => {
    const updatedUsers = [...userList];
    updatedUsers[currentUserIndex] = currentUserInfo;
    setUserList(updatedUsers);
    closeModal();
  };

  const deleteUser = (userId) => {
    const updatedUsers = userList.filter(user => user.id !== userId);
    setUserList(updatedUsers);
  };

  return (
    <div>
      <h2 id='dashboard-header'>Manage Users</h2>
      <table id="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {userList.map((user, userIndex) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button className="edit-button" onClick={() => openModal(userIndex)}>Edit</button>
                <button className="delete-button" onClick={() => deleteUser(user.id)}>Delete</button>
                <button className="view-button" onClick={() => openPreviewModal(userIndex)}>View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalIsOpen && (
        <div id="edit-user-modal" className="modal show">
          <div id="edit-user-modal-content" className="modal-content">
            <span id="edit-user-close" className="close" onClick={closeModal}>&times;</span>
            <h2>Edit User</h2>
            <form>
              <label>
                Name:
                <input
                  type="text"
                  name="name"
                  value={currentUserInfo.name || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  value={currentUserInfo.email || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Faculty Number:
                <input
                  type="text"
                  name="facultyNumber"
                  value={currentUserInfo.facultyNumber || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Sex:
                <input
                  type="text"
                  name="sex"
                  value={currentUserInfo.sex || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Civil Status:
                <input
                  type="text"
                  name="civilStatus"
                  value={currentUserInfo.civilStatus || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Nationality:
                <input
                  type="text"
                  name="nationality"
                  value={currentUserInfo.nationality || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Religion:
                <input
                  type="text"
                  name="religion"
                  value={currentUserInfo.religion || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Date of Birth:
                <input
                  type="text"
                  name="dateOfBirth"
                  value={currentUserInfo.dateOfBirth || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Place of Birth:
                <input
                  type="text"
                  name="placeOfBirth"
                  value={currentUserInfo.placeOfBirth || ''}
                  onChange={handleInputChange}
                />
              </label>
              <label>
                Residency:
                <input
                  type="text"
                  name="residency"
                  value={currentUserInfo.residency || ''}
                  onChange={handleInputChange}
                />
              </label>
            </form>
            <button type="button" id="save-button" onClick={saveChanges}>Save</button>
            <button type="button" id="cancel-button" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      )}

      {previewModalIsOpen && (
        <div id="preview-user-modal" className="modal show">
          <div id="preview-user-modal-content" className="modal-content">
            <span id="preview-user-close" className="close" onClick={closeModal}>&times;</span>
            <h2>User Information</h2>
            <div className="user-info-container">
              <img src={currentUserInfo.image} width="100px" alt="User" className="user-image" />
              <div className="user-details">
                <p><b>Name:</b> {currentUserInfo.name}</p>
                <p><b>Email:</b> {currentUserInfo.email}</p>
                <p><b>Faculty Number:</b> {currentUserInfo.facultyNumber}</p>
                <p><b>Sex:</b> {currentUserInfo.sex}</p>
                <p><b>Civil Status:</b> {currentUserInfo.civilStatus}</p>
                <p><b>Nationality:</b> {currentUserInfo.nationality}</p>
                <p><b>Religion:</b> {currentUserInfo.religion}</p>
                <p><b>Date of Birth:</b> {currentUserInfo.dateOfBirth}</p>
                <p><b>Place of Birth:</b> {currentUserInfo.placeOfBirth}</p>
                <p><b>Residency:</b>{currentUserInfo.residency}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
