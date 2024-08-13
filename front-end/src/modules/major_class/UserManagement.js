import React, { useState } from 'react';
import UserManagementCSS from '../styles/UserManagement.module.css';
import sampleImage from '../images/boy-sample-image.png';
import { FaPlus } from 'react-icons/fa';
import { useUserManagement } from '../hooks/useUserManagement'

const UserManagement = () => {

    const { userList , setUserList, updateDetails, createDetails, deleteAccount} = useUserManagement();


  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [userInfo, setUserInfo] = useState({
            id: '',
            image: sampleImage, 
            firstName: '',
            lastName: '',
            email: '',
            sex: '',
            role: '',
            civilStatus: '',
            nationality: '',
            religion: '',
            dateOfBirth: '',
            placeOfBirth: '',
            residency: '',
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
        image: userToEdit.image || sampleImage,
        firstName: userToEdit.firstName,
        lastName: userToEdit.lastName,
        email: userToEdit.email,
        sex: userToEdit.sex,
        role: userToEdit.role,
        civilStatus: userToEdit.civilStatus,
        nationality: userToEdit.nationality,
        religion: userToEdit.religion,
        dateOfBirth: userToEdit.dateofBirth,
        placeOfBirth: userToEdit.placeofBirth,
        residency: userToEdit.residency
      });
    } else {
      setUserInfo({
        id: '',
        image: sampleImage,
        firstName: '',
        lastName: '',
        email: '',
        sex: '',
        role: '',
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

    if (name === 'dateOfBirth') {
        const [year, month, day] = value.split('-').map(Number);
        setUserInfo(prevState => ({
            ...prevState,
            [name]: `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
        }));
    } else {
        setUserInfo(prevState=>({ ...prevState, [name]: value }));
       
    }
};

// const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     const months = [
//         'January', 'February', 'March', 'April', 'May', 'June',
//         'July', 'August', 'September', 'October', 'November', 'December',
//     ];

//     const month = months[date.getMonth()];
//     const day = date.getDate();
//     const year = date.getFullYear();

//     return `${year} ${month} ${day}`;
// };

const saveUser = async () => {
        const user = {
            firstName: userInfo.firstName,
            lastName: userInfo.lastName,
            email: userInfo.email,
            gender: userInfo.sex,
            password: userInfo.password,
            role: userInfo.role,
            civilStatus: userInfo.civilStatus,
            nationality: userInfo.nationality,
            religion: userInfo.religion,
            dateofBirth: userInfo.dateOfBirth,
            placeofBirth: userInfo.placeOfBirth,
            residency: userInfo.residency
        };

        let resultUser = null;

        if (isEditMode) {
            resultUser = await updateDetails(user, userInfo.id);

            if (resultUser) {
                setUserList(prevUserList =>
                    prevUserList.map(user =>
                        user && user.id === userInfo.id ? resultUser : user
                    )
                );
            } else {
                return;
            }
        } else {
            resultUser = await createDetails(user);

            if (resultUser) {
                setUserList(prevUserList => [...prevUserList, resultUser]);
            } else {
                return;
            }
        }
    
        closeModal();  
    
};


const deleteUser = async (userId) => {
    try {
        await deleteAccount(userId);

        setUserList(prevUserList => prevUserList.filter(user => user.id !== userId));

        closeModal();
        
    } catch (error) {
        alert(error);

    }
};


  return (
    <div className={UserManagementCSS['User-Management']}>
      <h2 id={UserManagementCSS['dashboard-header']}>Manage Users</h2>

    {localStorage.getItem('Role') !== 'secretary' && 
 
        <button onClick={() => openModal(null, 'add')} className={UserManagementCSS["add-user-button"]}>
          <FaPlus style={{marginRight: '8px' }} />
          Add New User
        </button>

    }
      <div className={UserManagementCSS["User-table-container"]}>
        <table id={UserManagementCSS["User-table"]}>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {userList.map((user, userIndex) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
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
                                FirstName:
                                <input
                                    id={UserManagementCSS['input-firstName']}
                                    type="text"
                                    name="firstName"
                                    value={userInfo.firstName}                                
                                    onChange={handleUserInputChange}
                                />
                            </label>

                            <label>
                                LastName:
                                <input
                                    id={UserManagementCSS['input-lastName']}
                                    type="text"
                                    name="lastName"
                                    value={userInfo.lastName}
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
                                Set New Password:
                                <input
                                    id={UserManagementCSS['input-password']}
                                    type="password"
                                    name="password"
                                    onChange={handleUserInputChange}
                                />
                            </label>      
                            <label>
                                Gender:

                                <select
                                    id={UserManagementCSS['input-sex']}
                                    name="sex"
                                    value={userInfo.sex}
                                    onChange={handleUserInputChange}
                                >
                                    <option value=''>Select a sex</option>
                                    <option value='male'>male</option>
                                    <option value='female'>female</option>
                                </select>   
                            </label>

                             <label>
                                Role:

                                <select
                                    id={UserManagementCSS['input-role']}
                                    name="role"
                                    value={userInfo.role}
                                    onChange={handleUserInputChange}
                                >
                                    <option value=''>Select a sex</option>
                                    <option value='faculty'>faculty</option>
                                    <option value='departmentChair'>departmentChair</option>
                                    <option value='dean'>dean</option>
                                    <option value='secretary'>secretary</option>
                                </select>   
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
                                    type="date"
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
    <div id={UserManagementCSS["image-avatar-container"]}>
            <img src={selectedUser.image} alt="User"/>  
          </div>
      <button className={UserManagementCSS["close-button"]} onClick={() => setViewModalOpen(false)}>
        &times;
      </button>
  
      {selectedUser && (
                            <>
                                <h2 id={UserManagementCSS["detail-description"]}>User Details</h2>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>ID:</b>
                                    <label>{selectedUser.id}</label>
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>FirstName:</b> {selectedUser.firstName === '' ? '--' : selectedUser.firstName}
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>LastName:</b> {selectedUser.lastName === '' ? '--' :selectedUser.lastName }
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Email:</b> {selectedUser.email === '' ? '--' : selectedUser.email }
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Sex:</b> {selectedUser.sex === '' ? '--' : selectedUser.sex}
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Civil Status:</b> {selectedUser.civilStatus === '' ? '--' : selectedUser.civilStatus}
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Nationality:</b> {selectedUser.nationality === '' ? '--' : selectedUser.nationality}
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Religion:</b> {selectedUser.religion === '' ? '--' : selectedUser.religion}
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Date of Birth:</b> {selectedUser.dateOfBirth === '' ? '--' : selectedUser.dateOfBirth}
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Place of Birth:</b> {selectedUser.placeOfBirth === '' ? '--' : selectedUser.placeOfBirth}
                                </div>
                                <div id={UserManagementCSS["detail-item"]}>
                                    <b>Residency:</b> {selectedUser.residency === '' ? '--' : selectedUser.residency}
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
