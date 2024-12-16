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

const ManageUnits = () => {
  const { role } = useContext(AuthContext);
  const { notify } = useToastMessage();

  const { updateUnits, unitsUpdateSuccess, unitsUpdateError, setUnitsUpdateError, setUnitsUpdateSuccess } = useUpdateUnits();
  const { deleteUnits, unitsDeleteSuccess, unitsDeleteError } = useDeleteUnits();
  const { refetchUnits, units, unitsFetchLoading, unitsFetchError } = useFetchUnits();
  const { facultyMembers, fetchFacultyMembersLoading } = useFetchFacultyMembers();

  const [selectedRole, setSelectedRole] = useState([]);
  const [newUnit, setNewUnit] = useState({ id: 0, units: '', role: '' });
  const [editing, setEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const getRoleName = (role) => {
    switch (role) {
      case 'admin_dean':
        return 'Dean';
      case 'admin_department_chair':
        return 'Department Chair';
      case 'admin_secretary':
        return 'Secretary';
      default:
        return 'Faculty Member';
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
        units: newUnit.units,
        role: editIndex,
      };
      await updateUnits(data, editIndex); 
    } else {
      selectedRole.forEach((role) => {
        const data = {
          units: newUnit.units,
          role: role.modifiedRole,
        };
      // createUnits(data);
      });
    }

    setNewUnit({ units: '', role: '' });
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setEditing(false);
    setEditIndex(null); 
  };

  const handleDeleteUnit = async (data) => {
    await deleteUnits(data.role); 
  };

  const handleEditUnit = (data) => {
    setNewUnit({ units: data.units, role: data.role})
    setEditIndex(data.role);
    setEditing(true);
    setIsEditModalOpen(true);
  };

  const openCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const closeCreateModal = () => {
    setIsCreateModalOpen(false);
    setEditing(false);
    setNewUnit({ units: '', role: '' });
  };

  const openEditModal = () => {
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditing(false);
    setNewUnit({ units: '', role: '' });
  };

  useEffect(() => {
    const checkAndNotify = (condition, type, message) => {
      if (condition) notify(type, message);
    };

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
      {/* <div className={styles.buttonGroup}>
        {(role !== 'admin_secretary') && (
          <button onClick={openCreateModal} className={styles.button}>
            Add Unit
          </button>
        )}
      </div> */}

      <div className={`${styles.container} ${ManageUserCSS['main-content']}`}>
        <h2 className={styles.heading}>Manage Units</h2>

        <div className={styles.unitsList}>
          <table id={styles.Table}>
            <thead>
              <tr>
                <th>Units</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {units.length === 0 ? (
                <tr>
                  <td colSpan='3' className={styles.noUnitsText}>No units available</td>
                </tr>
              ) : (
                units.map((unit, key) => (
                  <tr key={key}>
                    <td>{unit.units === null ? <small>No Units Yet</small> : unit.units}</td>
                    <td>{getRoleName(unit.role)}</td>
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
            <label htmlFor="unitName" className={styles.inputLabel}>
              Unit Name
            </label>
            <input
              id="unitName"
              type="number"
              min="0"
              name="units"
              onChange={handleInputChange}
              placeholder="Enter Quantity of Units"
              className={styles.input}
            />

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
              name="units"
              value={newUnit.units || ''}  
              onChange={handleInputChange}
              placeholder="Enter Quantity of Units"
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
