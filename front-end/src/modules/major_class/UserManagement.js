import React, { useState } from 'react';
import UserManagementCSS from '../styles/UserManagement.module.css';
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
      if (indexToUpdate >= 0) {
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
    setUserList(userList.filter( user => user.id !== userId ));
    closeModal();
  };

  return (
    <div className={UserManagementCSS['User-Management']}>
      <h2 id={UserManagementCSS['dashboard-header']}>Manage Users</h2>

    {localStorage.getItem('Role') !== 'secretary' && 

      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => openModal(null, 'add')} className={UserManagementCSS["add-user-button"]}>
          <FaPlus style={{ marginRight: '8px' }} />
          Add New User
        </button>
      </div>

    }
      <div id={UserManagementCSS["User-table-container"]}>
        <table id={UserManagementCSS["User-table"]}>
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
                 {localStorage.getItem('Role') !== 'secretary' && <button className={UserManagementCSS["edit-button"]} onClick={() => openModal(userIndex, 'edit')}>Edit</button>} 
                 {localStorage.getItem('Role') !== 'secretary' && <button className={UserManagementCSS["delete-button"]} onClick={() => deleteUser(user.id)}>Delete</button>}
                  <button className={UserManagementCSS["view-button"]} onClick={() => openViewModal(user.id)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalIsOpen && (
        <div id={UserManagementCSS["edit-user-modal"]} className={UserManagementCSS["modal"] || UserManagementCSS["show"]}>
          <div id={UserManagementCSS["edit-user-modal-content"]} className={UserManagementCSS["modal-content"]}>
            <h2>{modalTitle}</h2>
            <form>
              <label>
                Name:
                <input
                  id={UserManagementCSS['input-userInfo']}
                  type="text"
                  name="name"
                  value={userInfo.name}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Email:
                <input
                  id={UserManagementCSS['input-email']}
                  type="email"
                  name="email"
                  value={userInfo.email}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Faculty Number:
                <input
                  id={UserManagementCSS['input-facultyNumber']}
                  type="text"
                  name="facultyNumber"
                  value={userInfo.facultyNumber}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Sex:
                <input
                  id={UserManagementCSS['input-sex']}
                  type="text"
                  name="sex"
                  value={userInfo.sex}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Civil Status:
                <input
                  id={UserManagementCSS['input-civilStatus']}
                  type="text"
                  name="civilStatus"
                  value={userInfo.civilStatus}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Nationality:
                <input
                  id={UserManagementCSS['input-nationality']}
                  type="text"
                  name="nationality"
                  value={userInfo.nationality}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Religion:
                <input
                  id={UserManagementCSS['input-religion']}
                  type="text"
                  name="religion"
                  value={userInfo.religion}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Date of Birth:
                <input
                  id={UserManagementCSS['input-dateOfBirth']}
                  type="text"
                  name="dateOfBirth"
                  value={userInfo.dateOfBirth}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Place of Birth:
                <input
                  id={UserManagementCSS['input-placeOfBirth']}
                  type="text"
                  name="placeOfBirth"
                  value={userInfo.placeOfBirth}
                  onChange={handleUserInputChange}
                />
              </label>
              <label>
                Residency:
                <input
                  id={UserManagementCSS['input-residency']}
                  type="text"
                  name="residency"
                  value={userInfo.residency}
                  onChange={handleUserInputChange}
                />
              </label>
            </form>
            <button id={UserManagementCSS["save-button"]} type="button" onClick={saveUser}>{isEditMode ? 'Save Changes' : 'Save'}</button>
            <button id={UserManagementCSS["cancel-button"]} type="button" onClick={closeModal}>Cancel</button>
          </div>
        </div>
      )}

{viewModalOpen && (
<div id={UserManagementCSS["viewManagement"]} className={UserManagementCSS["modal"] || UserManagementCSS["show"]}>
    <div className={UserManagementCSS["view-modal-content"]}>
      <button className={UserManagementCSS["close-button"]} onClick={() => setViewModalOpen(false)}>
        &times;
      </button>
      {selectedUser && (
        <>
        <div id={UserManagementCSS["image-avatar-container"]}>
            <img src={selectedUser.image} alt="User"/>
          </div>
          <h2 id={UserManagementCSS["detail-description"]}>User Details</h2>
            <div id={UserManagementCSS["detail-item"]}>
              <b>ID:</b> 
              <label>{selectedUser.id}</label>
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Name:</b> {selectedUser.name}
            </div>
          <div id={UserManagementCSS["detail-item"]}>
              <b>Email:</b> {selectedUser.email}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Faculty Number:</b> {selectedUser.facultyNumber}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Sex:</b> {selectedUser.sex}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Civil Status:</b> {selectedUser.civilStatus}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Nationality:</b> {selectedUser.nationality}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Religion:</b> {selectedUser.religion}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Date of Birth:</b> {selectedUser.dateOfBirth}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Place of Birth:</b> {selectedUser.placeOfBirth}
            </div>
            <div id={UserManagementCSS["detail-item"]}>
              <b>Residency:</b> {selectedUser.residency}
            </div>
         
        </>
      )}
    </div>
  </div>
)}


    </div>
  );
}

export default UserManagement;
