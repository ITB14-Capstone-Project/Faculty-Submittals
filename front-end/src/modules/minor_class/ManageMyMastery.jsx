import React, { useState, useEffect, useContext } from 'react';
import Modal from 'react-modal';
import styles from '../styles/ManageMyMastery.module.css';
import ManageUnitsCSS from '../styles/ManageUnits.module.css';
import MultiSelect from 'multiselect-react-dropdown';
import UseLoading from '../hooks/useLoading';

import { useFetchMastery } from "../hooks/mastery/useFetchMastery";
import { useCreateMastery } from "../hooks/mastery/useCreateMastery";
import { useUpdateMastery } from "../hooks/mastery/useUpdateMastery";
import { useDeleteMastery } from "../hooks/mastery/useDeleteMastery";
import { useFetchCourses } from "../hooks/courses/useFetchCourses";
import { useToastMessage } from '../hooks/useToastMessage';
import { ToastContainer } from 'react-toastify';

import { AuthContext } from "./Faculty_UI";

const ManageMyMastery = () => {

  const { id } = useContext(AuthContext);
  const { notify } = useToastMessage();
  const [newMastery, setNewMastery] = useState('');
  const [editMastery, setEditMastery] = useState('');
  const [selectedCourses, setSelectedCourse] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { masteryData, masteryFetchLoading, refetchMasteryData } = useFetchMastery();

  const { createMastery, masteryError, masterySuccess, setMasterySuccess, setMasteryError } = useCreateMastery();
  const { updateMastery, masteryUpdateError, masteryUpdateSuccess, setMasteryUpdateSuccess, setMasteryUpdateError } = useUpdateMastery();
  const { deleteMastery, masteryDeleteError, masteryDeleteSuccess, setDeleteMasterySuccess, setDeleteMasteryError } = useDeleteMastery();
   const { courses, fetchCoursesLoading } = useFetchCourses();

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

    setMasterySuccess(null);
    setMasteryError(null);
    setMasteryUpdateSuccess(null);
    setMasteryUpdateError(null);
    setDeleteMasteryError(null);
    setDeleteMasterySuccess(null);
  }, [masteryError, masterySuccess, masteryUpdateError, masteryUpdateSuccess, masteryDeleteError, masteryDeleteSuccess]);

  const filteredMasteries = masteryData.filter(mastery =>
    mastery.user_id === id && 
    mastery.mastery.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMastery = async () => {
    if (newMastery) {
      selectedCourses.map(data=>{

        const masteryData = { 
          mastery: newMastery,
          course_code: data.course_code,
          course_description: data.course_description,
          user_id: String(id)
         };
        const result = createMastery(masteryData);
        if (result) {
          setTimeout(() => {
            refetchMasteryData();
          }, 2000);
        }
        setNewMastery('');
        setIsModalOpen(false);
      })
    }
  };


  const handleEditMastery = (index) => {
    setEditIndex(index);
    setEditMastery(filteredMasteries[index].mastery);
  };

  const handleSaveEditMastery = async () => {
    const updatedMasteryData = { mastery: editMastery };
    const id = filteredMasteries[editIndex].id;
    const result = await updateMastery(updatedMasteryData, id);
    if (result) {
      setEditIndex(null);
      setEditMastery('');
      setTimeout(() => {
        refetchMasteryData();
      }, 2000);
    }
  };

  const handleCancelEditMastery = () => {
    setEditIndex(null);
    setEditMastery('');
  };


  const handleDeleteMastery = async (id) => {
    await deleteMastery(id);
  };

  if (masteryFetchLoading || fetchCoursesLoading) return <UseLoading />;

  return (
    <div className={styles.container}>
      <h2>Manage My Mastery</h2>

      <div className={ManageUnitsCSS.buttonGroup}>
        <button onClick={() => setIsModalOpen(true)} className={styles.addButton}>Add New Mastery</button>
      </div>

      <div className={styles.searchSection}>
        <input
          type="text"
          placeholder="Search my masteries"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.input}
        />

      </div>

      <div id={ManageUnitsCSS.tableWrapper}>
        <table id={ManageUnitsCSS.Table}>
          <thead>
            <tr>
              <th>Mastery</th>
              <th>Course</th>
              <th>Course Description</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMasteries.length === 0 ? (
              <tr><td colSpan={4}>No Records Found!</td></tr>
            ) : (
              filteredMasteries.map((mastery, index) => (
                <tr key={mastery.id}>
                  <td>
                    {editIndex === index ? (
                      <input
                        type="text"
                        value={editMastery}
                        onChange={(e) => setEditMastery(e.target.value)}
                        className={styles.input}
                      />
                    ) : (
                      mastery.mastery
                    )}
                  </td>
                  <td>{mastery.course_code}</td>
                  <td>{mastery.course_description}</td>
                  <td className={ManageUnitsCSS.alignButtons}>
                    {editIndex === index ? (
                      <>
                        <button onClick={handleSaveEditMastery} className={styles.button}>Save</button>
                        <button onClick={handleCancelEditMastery} className={styles.cancelButton}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => handleEditMastery(index)} className={styles.editButton}>Edit</button>
                        <button onClick={() => handleDeleteMastery(mastery.id)} className={styles.deleteButton}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        contentLabel="Add Mastery Modal"
        className={styles.modal}
        overlayClassName={styles.overlay}
        ariaHideApp={false}
      >
        <h3>Add New Mastery</h3>
        <input
          type="text"
          placeholder="Enter new mastery"
          value={newMastery}
          onChange={(e) => setNewMastery(e.target.value)}
          className={styles.input}
        />
         <br/>  <br/>
         <MultiSelect
          onSelect={(selectedList) => setSelectedCourse(selectedList)}
          onRemove={(selectedList) => setSelectedCourse(selectedList)}
          className={styles.input}
          options={courses.data.map(course => ({
            ...course,
            displayCourse: `${course.course_code} - ${course.course_description}`
          }))}
          placeholder="Select Course"
          displayValue="displayCourse"
          style={{ searchBox: { border: 'none', padding: '0' } }}
        />
        <br/>
        <div className={styles.buttonGroup}>
          <button onClick={handleAddMastery} className={styles.button}>Add</button>
          <button onClick={() => setIsModalOpen(false)} className={`${styles.button} ${styles.cancelButton}`}>Cancel</button>
        </div>
      </Modal>

      <ToastContainer />
    </div>
  );
};

export default ManageMyMastery;
