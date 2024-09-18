import React, { useState } from 'react';
import ManageUserCSS from '../styles/ManageUser.module.css';
import { FaPlus, FaTrash, FaSearch } from 'react-icons/fa';
import { useUserManagement } from '../hooks/useUserManagement'

const ManageUsers = () => {

    const { userList , setUserList, updateDetails, createDetails, deleteAccount,
           isCreateDetails , isDeleteDetails , isUpdateDetails } = useUserManagement();

  const [searchContainer , setSearchContainer] = useState('');

  const searchedContainer = userList.filter(value=>value.firstName !== searchContainer.toLowerCase() ? value.firstName.includes(searchContainer.toLowerCase()) : [] );
  
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [userInfo, setUserInfo] = useState({
            id: '',
            attachedImage: null, 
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
        attachedImage: userToEdit.attachedImage ,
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
        attachedImage: null,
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

        setUserInfo(prevState=>({ ...prevState, [name]: value }));
    
};


const handleFileInput = (event) => {

    const file = event.target.files[0];

    if(file){
        setUserInfo(prevState=>({
            ...prevState,
            attachedImage: file,      
        }));
    }   
   
};

const handleDeleteImage = (event) => {

    const file = event.target.files;

            if(!file){
                setUserInfo(prevState=>({
                    ...prevState,
                    attachedImage: null
                } ));  
            } 
          
}


const saveUser = async () => {
    const setUserInfo = {   
        attachedImage: userInfo.attachedImage,
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        gender: userInfo.sex,
        email: userInfo.email,
        password: userInfo.password,
        role: userInfo.role,
        civilStatus: userInfo.civilStatus,
        nationality: userInfo.nationality,
        religion: userInfo.religion,
        dateofBirth: userInfo.dateOfBirth,
        placeofBirth: userInfo.placeOfBirth,
        residency: userInfo.residency
    };

        if (isEditMode) {

            await updateDetails(setUserInfo, userInfo.id);


           if(isUpdateDetails){

            setUserList(prevUserList =>
                prevUserList.map(user =>
                    user && user.id === userInfo.id ? setUserInfo : user
                )
            );
           }

        } else {

           await createDetails(setUserInfo);

            if (isCreateDetails) {
                setUserList(prevUserList => [...prevUserList, setUserInfo]);
            }
        };
        
        
};



const deleteUser = async (userId) => {
        await deleteAccount(userId);

        if(isDeleteDetails){
            setUserList(prevUserList => prevUserList.filter(user => user.id !== userId));

            closeModal();
        }
     
};


  return (
    <div className={ManageUserCSS['User-Management']}>
      <h2 id={ManageUserCSS['dashboard-header']}>Manage Users</h2>
        <div className={ManageUserCSS['first-container']}>
            
            <FaSearch id={ManageUserCSS['search-icon']}/>
            <input 
                type='text'
                id={ManageUserCSS['search-bar']}
                onChange={(e)=>setSearchContainer(e.target.value)}
                placeholder='Search...'
            />

            <button onClick={() => openModal(null, 'add')} className={ManageUserCSS["add-user-button"]}>
            <FaPlus style={{marginRight: '8px' }} />
            Add New User
            </button>

        </div>
       

      <div className={ManageUserCSS["User-table-container"]}>
        <table className={ManageUserCSS["User-table"]}>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
      
          {searchedContainer.map((user, userIndex) => (
            <tbody key={userIndex}>   
                <tr>
                    <td>{user.id || '--'}</td>
                    <td>{user.firstName || '--'}</td>
                    <td>{user.lastName || '--' }</td>
                    <td>{user.email || '--'}</td>
                    <td>
                    <button className={ManageUserCSS["edit-button"]} onClick={() => openModal(userIndex, 'edit')}>Edit</button>
                    <button className={ManageUserCSS["delete-button"]} onClick={() => deleteUser(user.id)}>Delete</button>
                    <button className={ManageUserCSS["view-button"]} onClick={() => openViewModal(user.id)}>View</button>
                    </td>
                </tr>  
            </tbody>
            ))}
      
        </table>
      </div>



      {modalIsOpen && (
                <div id={ManageUserCSS["edit-user-modal"]} className={ManageUserCSS["modal"] || ManageUserCSS["show"]}>

                    <div id={ManageUserCSS["edit-user-modal-content"]} className={ManageUserCSS["modal-content"]}>
                        <h2>{modalTitle}</h2>

                        <form>

                            <label>
                                Image:
                            {!userInfo.attachedImage ? (<>
                                <input
                                 id={ManageUserCSS['input-image']}
                                 type="file"
                                 value={userInfo.attachedImage}                            
                                 onChange={handleFileInput}
                               />
                                                 
                            </>) : (
                                
                                <section>
                                   <button type='button' className={ManageUserCSS['delete-image-button']} onClick={handleDeleteImage}>
                                            <FaTrash/>
                                    </button>
                                    
                                    <input
                                    id={ManageUserCSS['input-image-text']}
                                    type="text" 
                                    value={userInfo.attachedImage.name}
                                    disabled                        
                                    />
            
                                </section>)
                                             
                            }

                            </label>

                            <label>
                                FirstName:
                                <input
                                    id={ManageUserCSS['input-firstName']}
                                    type="text"
                                    name="firstName"
                                    value={userInfo.firstName}                                
                                    onChange={handleUserInputChange}
                                />
                            </label>

                            <label>
                                LastName:
                                <input
                                    id={ManageUserCSS['input-lastName']}
                                    type="text"
                                    name="lastName"
                                    value={userInfo.lastName}
                                    onChange={handleUserInputChange}
                                />
                            </label>

                            <label>
                                Email:
                                <input
                                    id={ManageUserCSS['input-email']}
                                    type="email"
                                    name="email"
                                    value={userInfo.email}
                                    onChange={handleUserInputChange}
                                />
                            </label>
                                  
                            <label>
                                Set New Password:
                                <input
                                    id={ManageUserCSS['input-password']}
                                    type="password"
                                    name="password"
                                    onChange={handleUserInputChange}
                                />
                            </label>      
                            <label>
                                Gender:

                                <select
                                    id={ManageUserCSS['input-sex']}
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
                                    id={ManageUserCSS['input-role']}
                                    name="role"
                                    value={userInfo.role}
                                    onChange={handleUserInputChange}
                                >
                                    <option value=''>Select a sex</option>
                                    <option value='faculty member'>faculty member</option>
                                    <option value='departmentChair'>departmentChair</option>
                                    <option value='dean'>dean</option>
                                    <option value='secretary'>secretary</option>
                                </select>   
                            </label>

                            <label>
                                Civil Status:
                                <input
                                    id={ManageUserCSS['input-civilStatus']}
                                    type="text"
                                    name="civilStatus"
                                    value={userInfo.civilStatus}
                                    onChange={handleUserInputChange}
                                />
                            </label>
                            <label>
                                Nationality:
                                <input
                                    id={ManageUserCSS['input-nationality']}
                                    type="text"
                                    name="nationality"
                                    value={userInfo.nationality}
                                    onChange={handleUserInputChange}
                                />
                            </label>
                            <label>
                                Religion:
                                <input
                                    id={ManageUserCSS['input-religion']}
                                    type="text"
                                    name="religion"
                                    value={userInfo.religion}
                                    onChange={handleUserInputChange}
                                />
                            </label>
                            <label>
                                Date of Birth:
                                <input
                                    id={ManageUserCSS['input-dateOfBirth']}
                                    type="date"
                                    name="dateOfBirth"
                                    value={userInfo.dateOfBirth}
                                    onChange={handleUserInputChange}
                                />
                            </label>
                            <label>
                                Place of Birth:
                                <input
                                    id={ManageUserCSS['input-placeOfBirth']}
                                    type="text"
                                    name="placeOfBirth"
                                    value={userInfo.placeOfBirth}
                                    onChange={handleUserInputChange}
                                />
                            </label>
                            <label>
                                Residency:
                                <input
                                    id={ManageUserCSS['input-residency']}
                                    type="text"
                                    name="residency"
                                    value={userInfo.residency}
                                    onChange={handleUserInputChange}
                                />
                            </label>

                            <button id={ManageUserCSS["save-button"]} type="button" onClick={saveUser}>{isEditMode ? 'Save Changes' : 'Save'}</button>
                            <button id={ManageUserCSS["cancel-button"]} type="button" onClick={closeModal}>Cancel</button>
                        </form>
                      
                    </div>
                </div>
            )}



{viewModalOpen && (
<div id={ManageUserCSS["viewManagement"]} className={ManageUserCSS["modal"] || ManageUserCSS["show"]}>

    <div className={ManageUserCSS["view-modal-content"]}>

    {selectedUser && (<>
    
    <div  id={ManageUserCSS["image-avatar-container"]}>
          
                <img 
                        src={`http://127.0.0.1:8000/storage/${selectedUser.attachedImage}`}
                        alt={selectedUser.attachedImage ? selectedUser.attachedImage : 'no image' } 
                    />        
          </div>
        
      <button className={ManageUserCSS["close-button"]} onClick={() => setViewModalOpen(false)}>
        &times;
      </button>
  
  
                                <h2 id={ManageUserCSS["detail-description"]}>User Details</h2>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>ID:</b>
                                    <label>{selectedUser.id}</label>
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>FirstName:</b> {selectedUser.firstName || '--'}
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>LastName:</b> {selectedUser.lastName || '--'}
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Email:</b> {selectedUser.email || '--' }
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Sex:</b> {selectedUser.sex || '--' } 
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Civil Status:</b> {selectedUser.civilStatus || '--'}
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Nationality:</b> {selectedUser.nationality || '--'}
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Religion:</b> {selectedUser.religion || '--'}
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Date of Birth:</b> {selectedUser.dateofBirth || '--'}
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Place of Birth:</b> {selectedUser.placeofBirth || '--'}
                                </div>
                                <div id={ManageUserCSS["detail-item"]}>
                                    <b>Residency:</b> {selectedUser.residency || '--'}
                                </div>
                            </>)}
    </div>
  </div>
)}


    </div>
  );
}

export default ManageUsers;
