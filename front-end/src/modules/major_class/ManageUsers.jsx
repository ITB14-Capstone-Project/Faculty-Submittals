import React, { useState, useEffect, useContext } from "react";

import ManageRepositoryCSS from "../styles/ManageRepository.module.css";

import styles from "../styles/ManageUser.module.css";
import seeMoreButton from "../styles/SetDocuments.module.css";
import mayCSS from "../styles/ManageAcademicYear.module.css";
import { IoSearch, IoClose } from "react-icons/io5";
import { FaPlus, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { useSearchBar } from "../hooks/useSearchBar";
import { useFetchUsers } from "../hooks/users/useFetchUsers";
import UseLoading from "../hooks/useLoading";
import { useCreateUser } from "../hooks/users/useCreateUser";
import { useUpdateUser } from "../hooks/users/useUpdateUser";
import { useDeleteUser } from "../hooks/users/useDeleteUser";
import { AuthContext as facultyContext } from "../minor_class/Faculty_UI";
import { AuthContext as adminContext } from "../major_class/Admin_UI";

import { ToastContainer } from "react-toastify";
import { useToastMessage } from "../hooks/useToastMessage";
import { useConfirmation } from "../hooks/useConfirmation";
import "react-toastify/dist/ReactToastify.css";
import useToggleRecords from "../hooks/useToggleRecords";

const ManageUsers = () => {
  const context = adminContext || facultyContext;
  const { role } = context || {};
  const { showDeleteUser } = useConfirmation();
  const { notify } = useToastMessage();

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const { visibleRecords, handleToggleRecords, showAllRecords } =
    useToggleRecords();
  const [searchTerm, setSearchTerm] = useState("");

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prevState) => !prevState);
  };

  const [UserInfo, setUserInfo] = useState(false);
  const [UserInfoData, setUserInfoData] = useState({});

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const { users, fetchUsersLoading, refetchUsers } = useFetchUsers();
  const {
    createUser,
    createUserLoading,
    createUserError,
    createUserSuccess,
    setCreateUserSuccess,
  } = useCreateUser();
  const {
    updateUser,
    updateErrorMessage,
    updateSuccessMessage,
    setupdateSuccessMessage,
  } = useUpdateUser();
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
    department: "",
    searchTerm: "",
  });

  useEffect(() => {
    if (!fetchUsersLoading) {
      const filtered = getFilteredData(searchTerm, users);
      setFilteredRecords(filtered);
    }
  }, [searchTerm, users, fetchUsersLoading]);

  useEffect(() => {
    updateErrorMessage && notify("error", updateErrorMessage);
    deleteErrorMessage && notify("error", deleteErrorMessage);
    createUserError && notify("error", createUserError);
    if (createUserSuccess) {
      notify("success", createUserSuccess);
      setCreateUserSuccess(null);
      setTimeout(() => {
        refetchUsers();
      }, 5000);
    }
    if (updateSuccessMessage) {
      notify("success", updateSuccessMessage);
      setupdateSuccessMessage(null);
      setTimeout(() => {
        refetchUsers();
      }, 5000);
    }
  }, [
    updateErrorMessage,
    deleteErrorMessage,
    createUserError,
    createUserSuccess,
    updateSuccessMessage,
  ]);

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
      department: "",
      searchTerm: "",
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewFaculty((prev) => ({
      ...prev,
      [name]: value || "",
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
      department: newFaculty.department,
    };

    try {
      const createdUser = await createUser(data);

      if (createdUser) {
        setShowModal(false);
      }
    } catch {
      notify("error", "Failed to create faculty member. Please try again.");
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
      password: member.password || "",
      role: member.role || "",
      department: member.department || "",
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
      password: newFaculty.password,
      role: newFaculty.role,
      department: newFaculty.department,
    };

    const updatedUser = await updateUser(selectedFaculty.id, updatedMember);

    if (updatedUser) {
      setShowModal(false);
    }
  };

  const handleView = (member) => {
    setUserInfoData(member);
    setUserInfo(true);
  };

  const closeModal = () => {
    setUserInfo(false);
  };

  const handleDelete = async (member) => {
    const confirmDelete = await showDeleteUser();
    if (confirmDelete) {
      try {
        await deleteUser(member.id);
        await refetchUsers();
      } catch {
        notify("error", "Failed to delete faculty member. Please try again.");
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
              value={searchTerm}
              name="searchTerm"
              id="search"
              placeholder="Search..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
        </div>

        <button
          onClick={handleAddNewFacultyMember}
          className={styles["add-new-faculty"]}
        >
          <FaPlus id={styles["plus-icon"]} style={{ marginRight: "10px" }} />
          Add Account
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
            <th>Role</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.length > 0 ? (
            filteredRecords.slice(0, visibleRecords).map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.lastname.toUpperCase()}</td>
                <td>{member.firstname.toUpperCase()}</td>
                <td>
                  {member.middlename ? member.middlename.toUpperCase() : "N/A"}
                </td>
                <td>{member.gender ? member.gender.toUpperCase() : "N/A"}</td>

                <td>
                  {member.role === "admin_dean"
                    ? "Dean"
                    : member.role === "admin_department_chair"
                    ? "Department Chair"
                    : member.role === "admin_secretary"
                    ? "Secretary"
                    : member.role === "faculty_member"
                    ? "Faculty Member"
                    : "--"}
                </td>

                <td>{member.email}</td>
                <td>
                  {member.department === null
                    ? "--"
                    : member.department.replace(/_/g, " ").toUpperCase()}
                </td>
                <td className={styles.align}>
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
                  <button
                    className={styles.button}
                    onClick={() => handleDelete(member)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={9} style={{ textAlign: "center" }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {filteredRecords.length > 10 && (
        <button
          onClick={() => handleToggleRecords(filteredRecords.length)}
          className={`${mayCSS.seeMoreButton} ${seeMoreButton.button}`}
        >
          {showAllRecords
            ? "See Less"
            : `See More (${filteredRecords.length - 10})`}
        </button>
      )}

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
                <label htmlFor="middlename">
                  Middle Name: <small>(Optional)</small>
                </label>
                <input
                  type="text"
                  className={styles.inputField}
                  id="middlename"
                  name="middlename"
                  value={newFaculty.middlename}
                  onChange={handleInputChange}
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
                  <option value="">Select Your Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              {modalMode === "edit" && (
                <>
                  <label htmlFor="password">
                    Password: <small>(Optional)</small>{" "}
                  </label>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <input
                      // type={isPasswordVisible ? 'text' : 'password'}
                      type="password"
                      // show="true"
                      className={styles.inputField}
                      id="password"
                      name="password"
                      onChange={handleInputChange}
                      required
                    />
                    {/* <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className={styles.eyeButton}
                  >
                    {isPasswordVisible ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                  </button> */}
                  </div>
                </>
              )}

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
                  <option value="">Please Select Role</option>
                  <option value="faculty_member">Faculty Member</option>
                  <option value="admin_dean">Dean</option>
                  <option value="admin_department_chair">
                    Department Chair
                  </option>
                  <option value="admin_secretary">Secretary</option>
                </select>
              </div>

              {role === "admin_department_chair" && (
                <div>
                  <label htmlFor="department">Department:</label>
                  <select
                    className={styles.inputField}
                    id="department"
                    name="department"
                    value={newFaculty.department || ""}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Please Select Department</option>
                    <option value="information_technology">IT</option>
                    <option value="computer_science">CS</option>
                  </select>
                </div>
              )}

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

      {UserInfo && (
        <div className={ManageRepositoryCSS["modal-overlay"]}>
          <div className={ManageRepositoryCSS["modal-content"]}>
            <span
              onClick={closeModal}
              className={ManageRepositoryCSS["modal-close-btn"]}
            >
              &times;
            </span>
            <div
              className={ManageRepositoryCSS["modal-header"]}
              style={{ backgroundColor: "rgb(0, 123, 255)" }}
            >
              <FaUser
                className={ManageRepositoryCSS["icon"]}
                style={{ marginRight: "10px" }}
              />

              <h3
                className={ManageRepositoryCSS["title"]}
                style={{ color: "white" }}
              >
                User Information
              </h3>
            </div>

            <p>
              <b>ID:</b> {UserInfoData.id}
            </p>
            <p>
              <b>First Name:</b> {UserInfoData.firstname}
            </p>
            <p>
              <b>Last Name:</b> {UserInfoData.lastname}
            </p>
            <p>
              <b>Email:</b> {UserInfoData.email}
            </p>
            <p>
              <b>Role:</b>
              {UserInfoData.role === "admin_dean"
                ? "Dean"
                : UserInfoData.role === "admin_department_chair"
                ? "Department Chair"
                : UserInfoData.role === "admin_secretary"
                ? "Secretary"
                : UserInfoData.role === "faculty_member"
                ? "Faculty Member"
                : "--"}
            </p>
            <p>
              <b>Department:</b> {UserInfoData.department ?? "--"}
            </p>
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};

export default ManageUsers;
