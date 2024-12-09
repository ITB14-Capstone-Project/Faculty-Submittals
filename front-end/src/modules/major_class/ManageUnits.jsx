import React, { useState } from 'react';
import styles from '../styles/ManageUnits.module.css';

const ManageUnits = () => {
  const [units, setUnits] = useState([]);
  const [newUnit, setNewUnit] = useState({ name: '', role: '' });
  const [editing, setEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUnit((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUnit = () => {
    if (newUnit.name && newUnit.role) {
      if (editing) {
        const updatedUnits = [...units];
        updatedUnits[editIndex] = newUnit;
        setUnits(updatedUnits);
        setEditing(false);
      } else {
        setUnits((prev) => [...prev, newUnit]);
      }
      setNewUnit({ name: '', role: '' });
    }
  };

  const handleEditUnit = (index) => {
    setNewUnit(units[index]);
    setEditIndex(index);
    setEditing(true);
  };

  const handleDeleteUnit = (index) => {
    const updatedUnits = units.filter((_, i) => i !== index);
    setUnits(updatedUnits);
  };

  return (
    <div className={styles.container}>
      <h2>Manage Units</h2>
      <div className={styles.formContainer}>
        <input
          type="text"
          name="name"
          value={newUnit.name}
          onChange={handleInputChange}
          placeholder="Unit Name"
          className={styles.input}
        />
        <select
          name="role"
          value={newUnit.role}
          onChange={handleInputChange}
          className={styles.select}
        >
          <option value="">Select Role</option>
          <option value="Admin">Admin</option>
          <option value="Department Chair">Department Chair</option>
          <option value="Secretary">Secretary</option>
          <option value="Faculty Member">Faculty Member</option>
        </select>
        <button onClick={handleAddUnit} className={styles.button}>
          {editing ? 'Update Unit' : 'Add Unit'}
        </button>
      </div>
      <div className={styles.unitsList}>
        {units.length === 0 ? (
          <p>No units available</p>
        ) : (
          units.map((unit, index) => (
            <div key={index} className={styles.unitItem}>
              <span>{unit.name} - {unit.role}</span>
              <button onClick={() => handleEditUnit(index)} className={styles.editButton}>
                Edit
              </button>
              <button onClick={() => handleDeleteUnit(index)} className={styles.deleteButton}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageUnits;
