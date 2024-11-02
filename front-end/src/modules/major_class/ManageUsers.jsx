import React, { useState, useEffect } from "react";
import styles from "../styles/ManageUser.module.css";
import { IoSearch, IoClose } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { useSearchBar } from "../hooks/useSearchBar";
import { useFetchUsers } from "../hooks/users/useFetchUsers";
import UseLoading from "../hooks/useLoading";
import { useCreateUser } from "../hooks/users/useCreateUser";
import { useUpdateUser } from "../hooks/users/useUpdateUser";
import { useDeleteUser } from "../hooks/users/useDeleteUser";

const ManageUsers = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const { users, fetchUsersLoading, refetchUsers } = useFetchUsers();
  const { createUser, createUserLoading } = useCreateUser();
  const { updateUser, updateErrorMessage } = useUpdateUser();
  const { deleteUser, deleteErrorMessage } = useDeleteUser();

  const { getFilteredData } = useSearchBar();
  const [filteredRecords, setFilteredRecords] = useState([]);

  const [newFaculty, setNewFaculty] = useState({
    attached_image: "",
    firstname: "",
    lastname: "",
    middlename: "",
    gender: "",
    email: "",
    password: "",
    role: "",
    searchTerm: "",
  });

  useEffect(() => {
    if (!fetchUsersLoading) {
      const filtered = getFilteredData(newFaculty.searchTerm, users);
      setFilteredRecords(filtered);
    }
  }, [newFaculty.searchTerm, users, fetchUsersLoading]);

  useEffect(() => {
    updateErrorMessage && alert(updateErrorMessage);
    deleteErrorMessage && alert(deleteErrorMessage);
  }, [updateErrorMessage, deleteErrorMessage]);

  const handleAddNewFacultyMember = () => {
    setModalMode("add");
    setShowModal(true);
    setNewFaculty({
      attached_image: "",
      firstname: "",
      lastname: "",
      middlename: "",
      gender: "",
      email: "",
      password: "",
      role: "",
      searchTerm: "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewFaculty((prev) => ({
      ...prev,
      [name]: value || "", // Default to empty string if value is undefined
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      attached_image: null,
      firstname: newFaculty.firstname,
      lastname: newFaculty.lastname,
      middlename: newFaculty.middlename,
      gender: newFaculty.gender,
      email: newFaculty.email,
      password: `${newFaculty.firstname}123`,
      role: newFaculty.role,
    };

    try {
      const createdUser = await createUser(data);

      if (createdUser) {
        alert("New faculty member has been created successfully.");
        setShowModal(false);
        await refetchUsers();
      }
    } catch {
      alert("Failed to create faculty member. Please try again.");
    }
  };

  const handleEdit = (member) => {
    setModalMode("edit");
    setSelectedFaculty(member);
    setNewFaculty({
      attached_image: "",
      firstname: member.firstname || "",
      middlename: member.middlename || "",
      lastname: member.lastname || "",
      email: member.email || "",
      gender: member.gender || "",
      role: member.role || "",
      searchTerm: "",
    });
    setShowModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedMember = {
      firstname: newFaculty.firstname,
      middlename: newFaculty.middlename,
      lastname: newFaculty.lastname,
      email: newFaculty.email,
      gender: newFaculty.gender,
      role: newFaculty.role,
    };

    try {
      const updatedUser = await updateUser(selectedFaculty.id, updatedMember);

      if (updatedUser) {
        alert("Faculty member updated successfully.");
        setShowModal(false);
        await refetchUsers();
      }
    } catch {
      alert("Failed to update faculty member. Please try again.");
    }
  };

  const handleView = (member) => {
    alert(`Faculty Name: ${member.firstname}, ${member.lastname}\nEmail: ${member.email}`);
  };

  const handleDelete = async (member) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${member.firstname} ${member.lastname}?`);
    if (confirmDelete) {
      try {
        await deleteUser(member.id);
        alert("Faculty member deleted successfully.");
        await refetchUsers();
      } catch {
        alert("Failed to delete faculty member. Please try again.");
      }
    }
  };

  if (fetchUsersLoading) return <UseLoading />;

  return (
    <div className={styles["main-content"]}>
      <div className={styles["sub-content"]}>
        <div className={styles["search-container"]}>
          <label htmlFor="search" className={styles["search-label"]}>
            <IoSearch className={styles["search-icon"]} />
            <input
              type="text"
              className={styles["search-bar"]}
              value={newFaculty.searchTerm}
              name="searchTerm"
              id="search"
              placeholder="Search..."
              onChange={handleInputChange}
            />
          </label>
        </div>

        <button
          onClick={handleAddNewFacultyMember}
          className={styles["add-new-faculty"]}
        >
          <FaPlus id={styles["plus-icon"]} />
          Add New Faculty Member
        </button>
      </div>

      <table id={styles["tabular-design"]}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Lastname</th>
            <th>Firstname</th>
            <th>Middlename</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.length > 0 ? (
            filteredRecords.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.lastname.toUpperCase()}</td>
                <td>{member.firstname.toUpperCase()}</td>
                <td>{member.middlename.toUpperCase()}</td>
                <td>{member.gender.toUpperCase()}</td>
                <td>{member.email}</td>
                <td>{member.role}</td>
                <td className={styles.align}>
                  <button className={styles.button} onClick={() => handleView(member)}>
                    View
                  </button>
                  <button className={styles.button} onClick={() => handleEdit(member)}>
                    Edit
                  </button>
                  <button className={styles.button} onClick={() => handleDelete(member)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} style={{ textAlign: "center" }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div className={`${styles.modal}`}>
          <div className={styles.modalContent}>
            <span className={styles.close} onClick={() => setShowModal(false)}>
              <IoClose />
            </span>
            <h2>{modalMode === "add" ? "Add New Faculty Member" : "Edit Faculty Member"}</h2>
            <form onSubmit={modalMode === "add" ? handleSubmit : handleUpdate}>
              <div>
                <label htmlFor="firstname">First Name:</label>
                <input
                  type="text"
                  className={styles.inputField}
                  id="firstname"
                  name="firstname"
                  value={newFaculty.firstname}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="middlename">Middle Name:</label>
                <input
                  type="text"
                  className={styles.inputField}
                  id="middlename"
                  name="middlename"
                  value={newFaculty.middlename}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="lastname">Last Name:</label>
                <input
                  type="text"
                  className={styles.inputField}
                  id="lastname"
                  name="lastname"
                  value={newFaculty.lastname}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="gender">Gender:</label>
                <select
                  className={styles.inputField}
                  id="gender"
                  name="gender"
                  value={newFaculty.gender || ""}
                  onChange={handleInputChange}
                  required
                >
                  <option value=''>Select Your Gender</option>
                  <option value='male'>Male</option>
                  <option value='female'>Female</option>
                </select>
              </div>
              <div>
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  className={styles.inputField}
                  id="email"
                  name="email"
                  value={newFaculty.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label htmlFor="role">Role:</label>
                <select
                  className={styles.inputField}
                  id="role"
                  name="role"
                  value={newFaculty.role || ""}
                  onChange={handleInputChange}
                  required
                >
                  <option value=''>Please Select Role</option>
                  <option value='faculty_member'>Faculty Member</option>
                  <option value='admin_dean'>Dean</option>
                  <option value='admin_department_chair'>Department Chair</option>
                  <option value='admin_secretary'>Secretary</option>
                </select>
              </div>
              <button type="submit" className={styles.doneButton}>
                {createUserLoading
                  ? "Loading..."
                  : modalMode === "add"
                  ? "Add Faculty"
                  : "Update Faculty"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
