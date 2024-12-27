import React, { useState, useEffect, useContext } from 'react';
import styles from '../styles/ManageUnits.module.css';
import ManageUserCSS from '../styles/ManageUser.module.css';
import Multiselect from 'multiselect-react-dropdown';
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useFetchUnits } from '../hooks/units/useFetchUnits';
import { useUpdateUnits } from "../hooks/units/useUpdateUnits";
import { useDeleteUnits } from "../hooks/units/useDeleteUnits";
import { useToastMessage } from '../hooks/useToastMessage';
import { ToastContainer } from 'react-toastify';
import Modal from 'react-modal';
import UseLoading from '../hooks/useLoading';
import { AuthContext } from './Admin_UI';
import { useCreateUnits } from '../hooks/units/useCreateUnits';

const ManageUnits = () => {
  const { role } = useContext(AuthContext);
  const { notify } = useToastMessage();

  const { createUnits, unitsCreateSuccess, unitscreateError } = useCreateUnits();
  const { updateUnits, unitsUpdateSuccess, unitsUpdateError, setUnitsUpdateError, setUnitsUpdateSuccess } = useUpdateUnits();
  const { deleteUnits, unitsDeleteSuccess, unitsDeleteError } = useDeleteUnits();
  const { refetchUnits, units, unitsFetchLoading, unitsFetchError } = useFetchUnits();
  const { facultyMembers, fetchFacultyMembersLoading } = useFetchFacultyMembers();

  const [selectedRole, setSelectedRole] = useState([]);
  const [newUnit, setNewUnit] = useState({ id: 0, units_laboratory: '', units_lecture:'', employment_status: '' });
  const [editing, setEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const getEmploymentStatus = (employment_status) => {
    switch (employment_status) {
      case 'COS':
        return 'COS';
      case 'full_time':
        return 'Full - Time';
      case 'part_time':
        return 'Part - Time';
      case 'permanent':
        return 'permanent';
      default:
        return '--';
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUnit((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUnit = async () => {
    if (editing) {
      const data = {
        units_laboratory: newUnit.units_laboratory,
        units_lecture: newUnit.units_lecture,
        employment_status: editIndex,
      };
      await updateUnits(data, editIndex); 
    } 
    else {
      selectedRole.forEach((role) => {
        const data = {
          units_laboratory: newUnit.units_laboratory,
          units_lecture: newUnit.units_lecture,
          email: role.email,
        };
      createUnits(data);
      });
    }

    setNewUnit({ units_laboratory: '', units_lecture: '', role: '' });
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setEditing(false);
    setEditIndex(null); 
  };

  const handleDeleteUnit = async (data) => {
    await deleteUnits(data.employment_status); 
  };

  const handleEditUnit = (data) => {
    setNewUnit({ units_laboratory: data.units_laboratory, units_lecture: data.units_lecture, employment_status: data.employment_status})
    setEditIndex(data.employment_status);
    setEditing(true);
    setIsEditModalOpen(true);
  };

  const openCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const closeCreateModal = () => {
    setIsCreateModalOpen(false);
    setEditing(false);
    setNewUnit({ units_laboratory: '', units_lecture: '', employment_status: '' });
  };

  // const openEditModal = () => {
  //   setIsEditModalOpen(true);
  // };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditing(false);
    setNewUnit({ units_laboratory: '', units_lecture: '', employment_status: '' });
  };

  useEffect(() => {
    const checkAndNotify = (condition, type, message) => {
      if (condition) notify(type, message);
    };

    checkAndNotify(unitsCreateSuccess, 'success', unitsCreateSuccess);
    checkAndNotify(unitscreateError, 'error', unitscreateError);
    checkAndNotify(unitsUpdateSuccess, 'success', unitsUpdateSuccess);
    checkAndNotify(unitsUpdateError, 'error', unitsUpdateError);
    checkAndNotify(unitsDeleteSuccess, 'success', unitsDeleteSuccess);
    checkAndNotify(unitsFetchError, 'error', unitsFetchError);
    checkAndNotify(unitsDeleteError, 'error', unitsDeleteError);

   setTimeout(async()=>{
      await refetchUnits()
   }, 2000)

    setUnitsUpdateError(null);
    setUnitsUpdateSuccess(null);
  }, [
    unitsDeleteSuccess,
    unitsUpdateSuccess,
    unitsUpdateError,
    unitsFetchError,
    unitsDeleteError,
  ]);

  if (unitsFetchLoading || fetchFacultyMembersLoading) return <UseLoading />;

  return (
    <div className={styles.mainContent}>
      <div className={styles.buttonGroup}>
        {(role !== 'admin_secretary') && (
          <button onClick={openCreateModal} className={styles.button}>
            Add Unit
          </button>
        )}
      </div>

      <div className={`${styles.container} ${ManageUserCSS['main-content']}`}>
        <h2 className={styles.heading}>Manage Units</h2>

        <div className={styles.unitsList}>
          <table id={styles.Table}>
            <thead>
              <tr>
                <th>Units <small>(Laboratory)</small></th>
                <th>Units <small>(lecture)</small></th>
                <th>Employment Status</th>
                <th>Faculty Name</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {units.length === 0 ? (
                <tr>
                  <td colSpan='4' className={styles.noUnitsText}>No units available</td>
                </tr>
              ) : (
                units.map((unit, key) => (
                  <tr key={key}>
                    <td>{unit.units_laboratory === null ? <small>No Units Yet</small> : unit.units_laboratory}</td>
                    <td>{unit.units_lecture === null ? <small>No Units Yet</small> : unit.units_lecture}</td>
                    <td>{getEmploymentStatus(unit.employment_status)}</td>
                    <td>{`${unit.firstname}, ${unit.lastname} ${unit.middlename} `}</td>
                    {(role !== 'admin_secretary') && (
                    <td>
                      <button
                        onClick={() => handleEditUnit(unit)}
                        className={styles.editButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteUnit(unit)}
                        className={styles.deleteButton}
                      >
                        Reset
                      </button>
                    </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Create Unit Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onRequestClose={closeCreateModal}
          contentLabel="Create Unit"
          className={styles.modalContent}
          overlayClassName={styles.modalOverlay}
          ariaHideApp={false}
        >
          <h2>Create a Unit</h2>
          <div className={styles.inputGroup}>
            <label htmlFor="unitName" className={styles.inputLabel}>Units (Laboratory):</label>
            <input
              id="unitName"
              type="number"
              min="0"
              name="units_laboratory"
              onChange={handleInputChange}
              placeholder="Enter Quantity of Units (lab)"
              className={styles.input}
            />
          <br/>
          <label htmlFor="unitName" className={styles.inputLabel}>Units (Lecture):</label>
            <input
              id="unitName"
              type="number"
              min="0"
              name="units_lecture"
              onChange={handleInputChange}
              placeholder="Enter Quantity of Units (lect)"
              className={styles.input}
            />
            <br/>
            <label htmlFor="unitName" className={styles.inputLabel}>Select Faculty:</label>
            <Multiselect
              options={!fetchFacultyMembersLoading && facultyMembers.map(faculty => ({
                ...faculty,
                faculty_name: `${faculty.lastname.toUpperCase()}, ${faculty.firstname.toUpperCase()}`
              }))}
              selectedValues={selectedRole}
              onSelect={(selected)=>setSelectedRole(selected)}
              onRemove={(selected)=>setSelectedRole(selected)}
              displayValue="faculty_name"
              className={styles.multiSelect}
            />
          </div>

          <div className={styles.modalButtons}>
            <button onClick={handleAddUnit} className={styles.button}>
              Add Unit
            </button>
            <button onClick={closeCreateModal} className={styles.cancelButton}>
              Cancel
            </button>
          </div>
        </Modal>

        {/* Edit Unit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onRequestClose={closeEditModal}
          contentLabel="Edit Unit"
          className={styles.modalContent}
          overlayClassName={styles.modalOverlay}
          ariaHideApp={false}
        >
          <h2>Edit a Unit</h2>
          <div className={styles.inputGroup}>
            <label htmlFor="unitName" className={styles.inputLabel}>
              Unit Name
            </label>
            <input
              id="unitName"
              type="number"
              min="0"
              name="units_laboratory"
              onChange={handleInputChange}
              placeholder="Enter Quantity of Units (lab)"
              className={styles.input}
            />
            <br/> 
            <input
              id="unitName"
              type="number"
              min="0"
              name="units_lecture"
              onChange={handleInputChange}
              placeholder="Enter Quantity of Units (lect)"
              className={styles.input}
            />
          </div>

          <div className={styles.modalButtons}>
            <button onClick={handleAddUnit} className={styles.button}>
              Update Unit
            </button>
            <button onClick={closeEditModal} className={styles.cancelButton}>
              Cancel
            </button>
          </div>
        </Modal>

        <ToastContainer />
      </div>
    </div>
  );
};

export default ManageUnits;
