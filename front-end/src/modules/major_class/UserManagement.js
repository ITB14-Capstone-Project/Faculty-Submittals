import React, { useState } from 'react';
import '../styles/UserManagement.css';
import sampleImage from '../images/boy-sample-image.png';
import { FaPlus } from 'react-icons/fa';

const UserManagement = () => {
  const [userList, setUserList] = useState([
    {
      id: '2001',
      image: sampleImage,
      name: 'Kathleen Equial',
      email: 'kathleen@example.com',
      facultyNumber: '123123123',
      sex: 'FEMALE',
      civilStatus: 'SINGLE',
      nationality: 'FILIPINO',
      religion: 'ROMAN CATHOLIC',
      dateOfBirth: 'March 5, 1990',
      placeOfBirth: 'Manila, Philippines',
      residency: 'Philippines'
    },
    {
      id: '2002',
      image: sampleImage,
      name: 'Alastair Ferrer',
      email: 'alastair@example.com',
      facultyNumber: '123123124',
      sex: 'MALE',
      civilStatus: 'MARRIED',
      nationality: 'FILIPINO',
      religion: 'CHRISTIAN',
      dateOfBirth: 'June 12, 1985',
      placeOfBirth: 'Cebu, Philippines',
      residency: 'Philippines'
    },
    {
      id: '2003',
      image: sampleImage,
      name: 'Lander Pelagio',
      email: 'lander@example.com',
      facultyNumber: '123123125',
      sex: 'MALE',
      civilStatus: 'SINGLE',
      nationality: 'FILIPINO',
      religion: 'MUSLIM',
      dateOfBirth: 'January 20, 1995',
      placeOfBirth: 'Davao, Philippines',
      residency: 'Philippines'
    }
  ]);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [userInfo, setUserInfo] = useState({
    id: '',
    image: sampleImage,
    name: '',
    email: '',
    facultyNumber: '',
    sex: '',
    civilStatus: '',
    nationality: '',
    religion: '',
    dateOfBirth: '',
    placeOfBirth: '',
    residency: ''
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const [modalTitle, setModalTitle] = useState('Add New User');

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const openModal = (userIndex, mode = 'edit') => {
    setIsEditMode(mode === 'edit');
    setModalTitle(mode === 'edit' ? 'Edit User' : 'Add New User');

    if (mode === 'edit') {
      const userToEdit = userList[userIndex];
      setUserInfo({
        id: userToEdit.id,
        image: userToEdit.image,
        name: userToEdit.name,
        email: userToEdit.email,
        facultyNumber: userToEdit.facultyNumber,
        sex: userToEdit.sex,
        civilStatus: userToEdit.civilStatus,
        nationality: userToEdit.nationality,
        religion: userToEdit.religion,
        dateOfBirth: userToEdit.dateOfBirth,
        placeOfBirth: userToEdit.placeOfBirth,
        residency: userToEdit.residency
      });
    } else {
      setUserInfo({
        id: '',
        image: sampleImage,
        name: '',
        email: '',
        facultyNumber: '',
        sex: '',
        civilStatus: '',
        nationality: '',
        religion: '',
        dateOfBirth: '',
        placeOfBirth: '',
        residency: ''
      });
    }

    setModalIsOpen(true);
  };

  const openViewModal = (userId) => {
    const user = userList.find(user => user.id === userId);
    setSelectedUser(user);
    setViewModalOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setViewModalOpen(false); 
  };

  const handleUserInputChange = (event) => {
    const { name, value } = event.target;
    setUserInfo({ ...userInfo, [name]: value });
  };

  const saveUser = () => {
    if (isEditMode) {
      const updatedUsers = [...userList];
      const indexToUpdate = userList.findIndex(user => user.id === userInfo.id);
      if (indexToUpdate !== -1) {
        updatedUsers[indexToUpdate] = userInfo;
        setUserList(updatedUsers);
      }
    } else {
      const newUser = {
        id: String(Date.now()),
        image: sampleImage,
        ...userInfo
      };
      setUserList([...userList, newUser]);
    }
    closeModal();
  };

  const deleteUser = (userId) => {
    const updatedUsers = userList.filter(user => user.id !== userId);
    setUserList(updatedUsers);
    closeModal();
  };

  return (
    <div className='User-Management'>
      <h2 id='dashboard-header'>Manage Users</h2>

      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => openModal(null, 'add')} className="add-user-button">
          <FaPlus style={{ marginRight: '8px' }} />
          Add New User
        </button>
      </div>

      <div id="User-table-container">
        <table id="User-table">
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
                 {localStorage.getItem('Role') !== 'secretary' && <button className="edit-button" onClick={() => openModal(userIndex, 'edit')}>Edit</button>} 
                 {localStorage.getItem('Role') !== 'secretary' && <button className="delete-button" onClick={() => deleteUser(user.id)}>Delete</button>}
                  <button className="view-button" onClick={() => openViewModal(user.id)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalIsOpen && (
        <div id="edit-user-modal" className="modal show">
          <div id="edit-user-modal-content" className="modal-content">
            <h2>{modalTitle}</h2>
            <form>
              <label>
                Name:
                <input
                  id='input-userInfo'
                  type="text"
                  name="name"
                  value={userInfo.name}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Email:
                <input
                  id='input-email'
                  type="email"
                  name="email"
                  value={userInfo.email}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Faculty Number:
                <input
                  id='input-facultyNumber'
                  type="text"
                  name="facultyNumber"
                  value={userInfo.facultyNumber}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Sex:
                <input
                  id='input-sex'
                  type="text"
                  name="sex"
                  value={userInfo.sex}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Civil Status:
                <input
                  id='input-civilStatus'
                  type="text"
                  name="civilStatus"
                  value={userInfo.civilStatus}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Nationality:
                <input
                  id='input-nationality'
                  type="text"
                  name="nationality"
                  value={userInfo.nationality}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Religion:
                <input
                  id='input-religion'
                  type="text"
                  name="religion"
                  value={userInfo.religion}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Date of Birth:
                <input
                  id='input-dateOfBirth'
                  type="text"
                  name="dateOfBirth"
                  value={userInfo.dateOfBirth}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Place of Birth:
                <input
                  id='input-placeOfBirth'
                  type="text"
                  name="placeOfBirth"
                  value={userInfo.placeOfBirth}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Residency:
                <input
                  id='input-residency'
                  type="text"
                  name="residency"
                  value={userInfo.residency}
                  onChange={handleUserInputChange}
                />
              </label>
            </form>
            <button id="save-button" type="button" onClick={saveUser}>{isEditMode ? 'Save Changes' : 'Save'}</button>
            <button id="cancel-button" type="button" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      )}

      {viewModalOpen && (
        <div id="viewManagement" className="modal show">
          <div className="view-modal-content">
            <button className="close-button" onClick={() => setViewModalOpen(false)}>&times;</button>
            {selectedUser && (
              <div>
                {/* <img src={selectedUser.image} alt="User" /> */}
                <div id='ViewManagement-table-container'> 
                <table id='ViewManagement-table'>
                    <thead>
                      <th><strong>ID</strong></th>
                      <th><strong>Name</strong></th>
                      <th><strong>Email</strong></th>
                      <th><strong>Faculty Number</strong></th>
                      <th><strong>Sex</strong></th>
                      <th><strong>Civil Status</strong></th>
                      <th><strong>Nationality</strong></th>
                      <th><strong>Religion</strong></th>
                      <th><strong>Date of Birth</strong></th>
                      <th><strong>Place of Birth</strong></th>
                      <th><strong>Residency</strong></th>
                    </thead>
                   
                      {userList.map((user)=>(
                    <tbody>
                          <td>{user.id}</td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.facultyNumber}</td>
                          <td>{user.sex}</td>
                          <td>{user.civilStatus}</td>
                          <td>{user.nationality}</td>
                          <td>{user.religion}</td>
                          <td>{user.dateOfBirth}</td>
                          <td>{user.placeOfBirth}</td>
                          <td>{user.residency}</td>
                    </tbody>
                      ))}
              
                </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
