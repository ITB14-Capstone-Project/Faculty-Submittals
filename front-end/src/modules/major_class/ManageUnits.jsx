import React, { useState, useEffect } from 'react';
import styles from '../styles/ManageUnits.module.css';
import ManageUserCSS from '../styles/ManageUser.module.css';
import Multiselect from 'multiselect-react-dropdown';
import { useFetchFacultyMembers } from "../hooks/users/useFetchFacultyMembers";
import { useFetchUnits } from '../hooks/units/useFetchUnits';
import { useCreateUnits } from "../hooks/units/useCreateUnits";
import { useUpdateUnits } from "../hooks/units/useUpdateUnits";
import { useDeleteUnits } from "../hooks/units/useDeleteUnits";
import { useToastMessage } from '../hooks/useToastMessage';
import { ToastContainer } from 'react-toastify';
import Modal from 'react-modal';
import UseLoading from '../hooks/useLoading';

const ManageUnits = () => {
  const { notify } = useToastMessage();
  const { createUnits, unitsSuccess, unitsError } = useCreateUnits();
  const { updateUnits, unitsUpdateSuccess, unitsUpdateError } = useUpdateUnits();
  const { deleteUnits, unitsDeleteSuccess } = useDeleteUnits();
  const { units, unitsFetchLoading, unitsFetchError } = useFetchUnits();
 const { facultyMembers, fetchFacultyMembersLoading } = useFetchFacultyMembers();
  // const defaultRole = [
  //   { role: 'admin_dean' },
  //   { role: 'admin_department_chair' },
  //   { role: 'admin_secretary' },
  //   { role: 'faculty_member' },
  // ];

  const [selectedRole, setSelectedRole] = useState([]);
  const [newUnit, setNewUnit] = useState({ id: 0, units: '', role: '' });
  const [editing, setEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleAddUnit = () => {
    selectedRole.forEach((role) => {
      const data = {
        units: newUnit.units,
        role: role.modifiedRole,
      };

      if (editing) {
        updateUnits(newUnit.id, data);
      } else {
        createUnits(data);
      }

      setNewUnit({ units: '', role: '' });
      setIsModalOpen(false);
    });
  };

  const handleEditUnit = (unitId) => {
    const unit = units.find(unit => unit.id === unitId);
    setNewUnit(unit);
    setEditIndex(unitId);
    setEditing(true);
    setIsModalOpen(true);
  };

  const handleDeleteUnit = (unitId) => {
    deleteUnits(unitId);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditing(false);
    setNewUnit({ units: '', role: '' });
  };

  useEffect(() => {
    if (unitsSuccess) {
      notify('success', unitsSuccess);
    } else if (unitsError) {
      notify('error', unitsError);
    }

    if (unitsUpdateSuccess) {
      notify('success', unitsUpdateSuccess);
    } else if (unitsUpdateError) {
      notify('error', unitsUpdateError);
    }

    if (unitsDeleteSuccess) {
      notify('success', unitsDeleteSuccess);
    }

    if (unitsFetchError) {
      notify('error', unitsFetchError);
    }
  }, [unitsSuccess, unitsDeleteSuccess, unitsUpdateSuccess, unitsError, unitsUpdateError, unitsFetchError]);

  if (unitsFetchLoading || fetchFacultyMembersLoading) return <UseLoading />;

  return (
    <div className={styles.mainContent}>
      <div className={styles.buttonGroup}>
        <button onClick={openModal} className={styles.button}>
          Add Unit
        </button>
      </div>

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
                units.map((unit) => (
                  <tr key={unit.id}>
                    <td>{unit.units === null ? <small>No Units Yet</small> : unit.units}</td>
                    <td>{getRoleName(unit.role)}</td>
                    <td>
                      <button
                        onClick={() => handleEditUnit(unit.id)}
                        className={styles.editButton}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteUnit(unit.id)}
                        className={styles.deleteButton}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!editing ? (
           <Modal
           isOpen={isModalOpen}
           onRequestClose={closeModal}
           contentLabel="Manage Unit"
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
              options={!fetchFacultyMembersLoading && facultyMembers.map(faculty=>({
                ...faculty,
                faculty_name: `${faculty.lastname.toUpperCase()}, ${faculty.firstname.toUpperCase()}`
              }))}
              selectedValues={selectedRole}
              onSelect={(selectedList) => {
                setSelectedRole(selectedList);
              }}
              onRemove={(selectedList) => {
                setSelectedRole(selectedList);
              }}
              displayValue="faculty_name"
              className={styles.multiSelect}
            />

           </div>
           

           <div className={styles.modalButtons}>
             <button onClick={handleAddUnit} className={styles.button}>
                Add Unit
             </button>
             <button onClick={closeModal} className={styles.cancelButton}>
               Cancel
             </button>
           </div>
         </Modal>

        ) : (

          <Modal
          isOpen={isModalOpen}
          onRequestClose={closeModal}
          contentLabel="Manage Unit"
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
            <button onClick={closeModal} className={styles.cancelButton}>
              Cancel
            </button>
          </div>
        </Modal>
        )}
          
       
        <ToastContainer />
      </div>
    </div>
  );
};

export default ManageUnits;
