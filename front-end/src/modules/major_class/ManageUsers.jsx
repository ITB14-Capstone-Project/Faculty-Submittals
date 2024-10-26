import React, { useState, useEffect } from "react";
import styles from "../styles/ManageUser.module.css";
import { IoSearch, IoClose } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { useSearchBar } from "../hooks/useSearchBar";
import { useFetchUsers } from "../hooks/users/useFetchUsers";
import UseLoading from "../hooks/useLoading";
import { useCreateUser } from "../hooks/users/useCreateUser";

const ManageUsers = () => {
  const [facultyInfo, setFacultyInfo] = useState([
    { id: 1, facultyName: "Lander Pelagio", email: "lander@gmail.com" },
    { id: 2, facultyName: "Aries Pelagio", email: "aries@gmail.com" },
    { id: 3, facultyName: "Jhon Pelagio", email: "jhonn@gmail.com" },
    { id: 4, facultyName: "Danice Pelagio", email: "danice@gmail.com" },
    { id: 5, facultyName: "Daniela Pelagio", email: "daniela@gmail.com" },
    {
      id: 6,
      facultyName: "Princess Leticia Pelagio",
      email: "princessleticia@gmail.com",
    },
    { id: 7, facultyName: "Alfonso Pelagio", email: "alfonso@gmail.com" },
    { id: 8, facultyName: "Angel Pelagio", email: "angel@gmail.com" },
    { id: 9, facultyName: "Diana Pelagio", email: "diana@gmail.com" },
    { id: 10, facultyName: "Xyrus Abucal", email: "xyrus@gmail.com" },
    { id: 11, facultyName: "Angelyn Rodelas", email: "angelyn@gmail.com" },
    { id: 12, facultyName: "Jan David Sioson", email: "jandavid@gmail.com" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const { users, fetchUsersLoading, fetchUsersError, refetchUsers } =
    useFetchUsers();
  const { createUser, createUserLoading, createUserError } = useCreateUser();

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
  }, [newFaculty.searchTerm, users]);

  const handleAddNewFacultyMember = () => {
    setModalMode("add");
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewFaculty((prev) => ({ ...prev, [name]: value }));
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

    const createdUser = await createUser(data);

    if (createdUser) {
      alert("New faculty member has been created successfully.");
      setShowModal(false);

      await refetchUsers();
    }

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

  const handleEdit = (member) => {
    setModalMode("edit");
    setSelectedFaculty(member);
    setNewFaculty({
      firstName: member.facultyName.split(" ")[0],
      middleName: member.facultyName.split(" ")[1],
      lastName: member.facultyName.split(" ")[2],
      email: member.email,
    });
    setShowModal(true);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    const updatedMember = {
      ...selectedFaculty,
      facultyName: `${newFaculty.firstName} ${newFaculty.middleName} ${newFaculty.lastName}`,
      email: newFaculty.email,
    };

    setFacultyInfo((prev) =>
      prev.map((member) =>
        member.id === updatedMember.id ? updatedMember : member
      )
    );
    setFilteredRecords((prev) =>
      prev.map((member) =>
        member.id === updatedMember.id ? updatedMember : member
      )
    );
    setShowModal(false);
  };

  const handleView = (member) => {
    alert(`Faculty Name: ${member.facultyName}\nEmail: ${member.email}`);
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
            filteredRecords.map((member, index) => (
              <tr key={index}>
                <td>{member.id}</td>
                <td>{member.lastname.toUpperCase()}</td>
                <td>{member.firstname.toUpperCase()}</td>
                <td>{member.middlename.toUpperCase()}</td>
                <td>{member.gender.toUpperCase()}</td>
                <td>{member.email}</td>
                <td>{member.role}</td>
                <td>
                  <button
                    className={styles.button}
                    onClick={() => handleView(member)}
                  >
                    View
                  </button>
                  <button
                    className={styles.button}
                    onClick={() => handleEdit(member)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <>
              <tr>
                <td colSpan={8} style={{ textAlign: "center" }}>
                  No records found
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>

      {showModal && (
        <div className={`${styles.modal}`}>
          <div className={styles.modalContent}>
            <span className={styles.close} onClick={() => setShowModal(false)}>
              <IoClose />
            </span>
            <h2>
              {modalMode === "add"
                ? "Add New Faculty Member"
                : "Edit Faculty Member"}
            </h2>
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
                  value={newFaculty.gender}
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
                  value={newFaculty.role}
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
