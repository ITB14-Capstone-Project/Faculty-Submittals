import React, { useState } from "react";
import styles from "../styles/ManageMastery.module.css";

// Default data for faculty members
const facultyMembers = [
  "Dr. Alice Smith",
  "Prof. John Doe",
  "Dr. Emily Johnson",
  "Prof. Mark Lee",
  "Dr. Sarah Williams",
];

const defaultMasteries = [
  { mastery: "Network Administration & Security", faculty: "Dr. Alice Smith" },
  { mastery: "Database Management", faculty: "Prof. John Doe" },
  { mastery: "Systems Administration", faculty: "Dr. Emily Johnson" },
  { mastery: "Web Development", faculty: "Prof. Mark Lee" },
  {
    mastery: "Software Development & Programming",
    faculty: "Dr. Sarah Williams",
  },
  {
    mastery: "Enterprise Resource Planning (ERP) Systems",
    faculty: "Dr. Alice Smith",
  },
];

const ManageMastery = () => {
  const [masteries, setMasteries] = useState(defaultMasteries);
  const [newMastery, setNewMastery] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editMastery, setEditMastery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const handleAddMastery = () => {
    if (newMastery && selectedFaculty) {
      setMasteries([
        ...masteries,
        { mastery: newMastery, faculty: selectedFaculty },
      ]);
      setNewMastery("");
      setSelectedFaculty("");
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
    setEditMastery("");
  };

  const handleDeleteMastery = (index) => {
    const updatedMasteries = masteries.filter((_, i) => i !== index);
    setMasteries(updatedMasteries);
  };

  const filteredMasteries = masteries.filter((mastery) =>
    mastery.mastery.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <h2>Manage Masteries</h2>

      {/* Add New Mastery Section */}
      <div className={styles.addMasterySection}>
        <select
          value={selectedFaculty}
          onChange={(e) => setSelectedFaculty(e.target.value)}
          className={styles.select}
        >
          <option value="">Select Faculty Member</option>
          {facultyMembers.map((faculty, index) => (
            <option key={index} value={faculty}>
              {faculty}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Enter new mastery"
          value={newMastery}
          onChange={(e) => setNewMastery(e.target.value)}
          className={styles.input}
        />
        <button onClick={handleAddMastery} className={styles.button}>
          Add Mastery
        </button>
      </div>

      {/* Search and Filter Section */}
      <div className={styles.searchSection}>
        <input
          type="text"
          placeholder="Search masteries"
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
            <th>Faculty Member</th>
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
              <td>{mastery.faculty}</td>
              <td>
                {editIndex === index ? (
                  <button
                    onClick={handleSaveEditMastery}
                    className={styles.button}
                  >
                    Save
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleEditMastery(index)}
                      className={styles.editButton}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteMastery(index)}
                      className={styles.deleteButton}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageMastery;
