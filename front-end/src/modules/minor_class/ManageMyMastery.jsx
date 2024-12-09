import React, { useState } from 'react';
import { FaBrain } from 'react-icons/fa';
import Modal from 'react-modal';
import styles from '../styles/ManageMyMastery.module.css';

// Sample faculty name (this would come from authentication)
const facultyName = 'Prof. John Doe';

const ManageMyMastery = () => {
  const [masteries, setMasteries] = useState([]);
  const [newMastery, setNewMastery] = useState('');
  const [editMastery, setEditMastery] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddMastery = () => {
    if (newMastery) {
      setMasteries([...masteries, { mastery: newMastery, faculty: facultyName }]);
      setNewMastery('');
      closeModal();
    }
  };

  const handleEditMastery = (index) => {
    setEditIndex(index);
    setEditMastery(masteries[index].mastery);
  };

  const handleSaveEditMastery = () => {
    const updatedMasteries = [...masteries];
    updatedMasteries[editIndex].mastery = editMastery;
    setMasteries(updatedMasteries);
    setEditIndex(null);
    setEditMastery('');
  };

  const handleDeleteMastery = (index) => {
    const updatedMasteries = masteries.filter((_, i) => i !== index);
    setMasteries(updatedMasteries);
  };

  const filteredMasteries = masteries.filter((mastery) =>
    mastery.mastery.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className={styles.container}>
      <h2><FaBrain /> Manage My Mastery</h2>
      
      {/* Search Section */}
      <div className={styles.searchSection}>
        <input
          type="text"
          placeholder="Search my masteries"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.input}
        />
      </div>

      {/* Mastery List Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Mastery</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredMasteries.map((mastery, index) => (
            <tr key={index}>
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
              <td>
                {editIndex === index ? (
                  <button onClick={handleSaveEditMastery} className={styles.button}>Save</button>
                ) : (
                  <>
                    <button onClick={() => handleEditMastery(index)} className={styles.editButton}>Edit</button>
                    <button onClick={() => handleDeleteMastery(index)} className={styles.deleteButton}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Mastery Button */}
      <button onClick={openModal} className={styles.addButton}>Add Mastery</button>

      {/* Modal for Adding Mastery */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Add Mastery Modal"
        className={styles.modal}
        overlayClassName={styles.overlay}
      >
        <h3>Add New Mastery</h3>
        <input
          type="text"
          placeholder="Enter new mastery"
          value={newMastery}
          onChange={(e) => setNewMastery(e.target.value)}
          className={styles.input}
        />
        <button onClick={handleAddMastery} className={styles.button}>Add</button>
        <button onClick={closeModal} className={styles.button}>Cancel</button>
      </Modal>
    </div>
  );
};

export default ManageMyMastery;
