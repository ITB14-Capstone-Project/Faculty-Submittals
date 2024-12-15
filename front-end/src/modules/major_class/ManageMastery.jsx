import React, { useState, useEffect, useContext } from "react";
import styles from "../styles/ManageMastery.module.css";
import MyMasteryCSS from "../styles/ManageMyMastery.module.css";
import ManageUnitsCSS from '../styles/ManageUnits.module.css';
import MultiSelect from 'multiselect-react-dropdown';
import UseLoading from "../hooks/useLoading";
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useCreateMastery } from "../hooks/mastery/useCreateMastery";
import { useUpdateMastery } from "../hooks/mastery/useUpdateMastery";
import { useDeleteMastery } from "../hooks/mastery/useDeleteMastery"; 
import { useFetchMastery } from "../hooks/mastery/useFetchMastery";
import { useToastMessage } from '../hooks/useToastMessage';
import { ToastContainer } from 'react-toastify';
import { AuthContext } from "./Admin_UI";

const ManageMastery = () => {
  const { role } = useContext(AuthContext)
  const { notify } = useToastMessage();
  const [newMastery, setNewMastery] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editMastery, setEditMastery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { facultyMembers, fetchFacultyMembersLoading } = useFetchFacultyMembers();
  const { masteryData, masteryFetchLoading, refetchMasteryData } = useFetchMastery();

  const { createMastery, masteryError, masterySuccess, setMasterySuccess, setMasteryError } = useCreateMastery();
  const { updateMastery, masteryUpdateError, masteryUpdateSuccess, setMasteryUpdateSuccess, setMasteryUpdateError } = useUpdateMastery();
  const { deleteMastery, masteryDeleteError, masteryDeleteSuccess, setDeleteMasterySuccess, setDeleteMasteryError } = useDeleteMastery();

  const handleAddMastery = async () => {
    await Promise.all(
      selectedFaculty.map(selected=>{
        if (newMastery && selectedFaculty.length > 0) {
          const masteryData = { mastery: newMastery, user_id: selected.id.toString() };
          const result = createMastery(masteryData);
          if (result) {
            setIsModalOpen(false);
            setNewMastery(""); 
            setSelectedFaculty([]); 
            setTimeout(async () => {
              refetchMasteryData(); 
            }, 2000);
          }
        }
      })
    )
  };

  const handleEditMastery = (index) => {
    setEditIndex(index);
    setEditMastery(masteryData[index].mastery);
  };

  const handleSaveEditMastery = async () => {
    const updatedMasteryData = { mastery: editMastery };
    const id = masteryData[editIndex].id;
    const result = await updateMastery(updatedMasteryData, id);
    if (result) {
      setEditIndex(null); 
      setEditMastery(""); 
      setTimeout(async () => {
        refetchMasteryData(); 
      }, 2000);
    }
  };

  const handleCancelEditMastery = () => {
    setEditIndex(null); 
    setEditMastery(""); 
  };

  const handleDeleteMastery = async (id) => {
    await deleteMastery(id);
  };

  const filteredMasteries = masteryData.filter(mastery => {
    const masteryText = mastery.mastery ? mastery.mastery.toLowerCase() : "";
    const facultyText = mastery.firstname && mastery.lastname
      ? `${mastery.firstname} ${mastery.lastname}`.toLowerCase()
      : "";

    return masteryText.includes(searchTerm.toLowerCase()) || facultyText.includes(searchTerm.toLowerCase());
  });

  useEffect(() => {
    const handleNotificationAndRefetch = (message, type) => {
      if (message) {
        notify(type, message);
        setTimeout(() => {
          refetchMasteryData();
        }, 2000);
      }
    };
  
    handleNotificationAndRefetch(masteryError, 'error');
    handleNotificationAndRefetch(masteryUpdateError, 'error');
    handleNotificationAndRefetch(masteryDeleteError, 'error');
    handleNotificationAndRefetch(masterySuccess, 'success');
    handleNotificationAndRefetch(masteryUpdateSuccess, 'success');
    handleNotificationAndRefetch(masteryDeleteSuccess, 'success');

    setMasterySuccess(null) 
    setMasteryError(null) 
    setMasteryUpdateSuccess(null)
    setMasteryUpdateError(null)
    setDeleteMasteryError(null)
    setDeleteMasterySuccess(null)

  }, [masteryError, masterySuccess, masteryUpdateError, masteryUpdateSuccess, masteryDeleteError, masteryDeleteSuccess,
    setMasterySuccess,setMasteryError, setMasteryUpdateSuccess,setMasteryUpdateError, setDeleteMasteryError, setDeleteMasterySuccess 
  ]);
  

  if (fetchFacultyMembersLoading || masteryFetchLoading) return <UseLoading />;

  return (
    <div className={styles.container}>
      <h2>Manage Masteries</h2>
      <div className={ManageUnitsCSS.buttonGroup}>
      {(role !== 'admin_secretary') && (
        <button onClick={() => setIsModalOpen(true)} className={ManageUnitsCSS.button}>
          Add New Mastery
        </button>
      )}
      </div>

      {isModalOpen && (
        <div>
          <div className={MyMasteryCSS.overlay} onClick={() => setIsModalOpen(false)}></div>
          <div className={MyMasteryCSS.modal}>
            <span onClick={() => setIsModalOpen(false)} className={styles.close}>
              &times;
            </span>
            <h3>Add New Mastery</h3>
            <MultiSelect
              onSelect={(selectedList) => setSelectedFaculty(selectedList)}
              onRemove={(selectedList) => setSelectedFaculty(selectedList)}
              options={facultyMembers.map(faculty => ({
                ...faculty,
                displayValue: `${faculty.lastname}, ${faculty.firstname}`
              }))}
              displayValue="displayValue"
              style={{ searchBox: { border: 'none', padding: '0' } }}
              className={styles.select}
            />
            <input
              type="text"
              placeholder="Enter new mastery"
              onChange={(e) => setNewMastery(e.target.value)}
              className={styles.input}
            />
            <button onClick={handleAddMastery} className={styles.button}>
              Add Mastery
            </button>
          </div>
        </div>
      )}

      <div className={styles.searchSection}>
        <input
          type="text"
          placeholder="Search masteries"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={MyMasteryCSS.tableWrapper}>
        <table id={ManageUnitsCSS.Table}>
          <thead>
            <tr>
              <th>Mastery</th>
              <th>Faculty Member</th>
              {(role !== 'admin_secretary') && ( <th>Actions</th> )}
            </tr>
          </thead>
          <tbody>
            {filteredMasteries.length === 0 ? (
              <td colSpan={3}>No Records Found!</td>
            ) : (filteredMasteries.map((mastery, index) => (
              <tr key={mastery.id}>
                <td>
                  {editIndex === index ? (
                    <input
                      type="text"
                      value={editMastery || ""}
                      onChange={(e) => setEditMastery(e.target.value)}
                      className={styles.input}
                    />
                  ) : (
                    mastery.mastery
                  )}
                </td>
                <td>{`${mastery.users.firstname}, ${mastery.users.lastname} ${mastery.users.middlename}`}</td>

                {(role !== 'admin_secretary') && (
                <td>
                  {editIndex === index ? (
                    
                    <>
                      <button onClick={handleSaveEditMastery} className={styles.saveButton}>
                        Save
                      </button>
                      <button onClick={handleCancelEditMastery} className={styles.cancelButton}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEditMastery(index)}
                        className={styles.editButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteMastery(mastery.id)}
                        className={styles.deleteButton}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
                )}
              </tr>
            )
            ))}
          </tbody>
        </table>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ManageMastery;
