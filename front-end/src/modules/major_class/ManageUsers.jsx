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
  const { role } = useContext(context) || {};
  const { showDeleteUser } = useConfirmation();
  const { notify } = useToastMessage();

  const { visibleRecords, handleToggleRecords, showAllRecords } =
    useToggleRecords();
  const [searchTerm, setSearchTerm] = useState("");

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
    program: "",
    employment_status: "",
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
      }, 2000);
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
      program: "",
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
      program: newFaculty.program,
      employment_status: newFaculty.employment_status,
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
      program: member.program || "",
      employment_status: member.employment_status || "",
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
      program: newFaculty.program,
      employment_status: newFaculty.employment_status,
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
        { role !== "admin_secretary" && (
          <button
            onClick={handleAddNewFacultyMember}
            className={styles["add-new-faculty"]}
          >
            <FaPlus id={styles["plus-icon"]} style={{ marginRight: "10px" }} />
            Add Account
          </button>
        )}

      </div>

      <table id={styles["tabular-design"]}>
        <thead>
          <tr>
            <th>#</th>
            <th>Employment Status</th>
            <th>Lastname</th>
            <th>Firstname</th>
            <th>Middlename</th>
            <th>Role</th>
            <th>Email</th>
            <th>Program</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredRecords.length > 0 ? (
            filteredRecords.slice(0, visibleRecords).map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td style={{ textAlign: 'center'}}>
                  <small>{member.employment_status === "part_time"
                    ? "Part-Time - (9 units)": member.employment_status === "COS" ? "COS - (24 units)"
                    : member.employment_status === "full_time"
                    ? "Full-Time - (9 units)"
                    : member.employment_status === "permanent" && "Permanent - (21 units)"}</small>
                </td>
                <td>{member.lastname.toUpperCase()}</td>
                <td>{member.firstname.toUpperCase()}</td>
                <td>
                  {member.middlename ? member.middlename.toUpperCase() : "--"}
                </td>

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
                  {member.program === null
                    ? "--"
                    : member.program.replace(/_/g, " ").toUpperCase()}
                </td>
                <td className={styles.align}>
                  <button
                    className={styles.button}
                    onClick={() => handleView(member)}
                  >
                    View
                  </button>
                  { (role !== "admin_secretary") && (
                    <>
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
                    </>
                  )}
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
                ? "Create a New Account"
                : "Edit Account"}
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
                      type="password"
                      className={styles.inputField}
                      id="password"
                      name="password"
                      onChange={handleInputChange}
                    />
                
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

              {(newFaculty.role === "admin_department_chair" || role === "admin_department_chair") && (
                <div>
                  <label htmlFor="program">Program:</label>
                  <select
                    className={styles.inputField}
                    id="program"
                    name="program"
                    value={newFaculty.program || ""}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Please Select Program</option>
                    <option value="information_technology">IT</option>
                    <option value="computer_science">CS</option>
                  </select>
                </div>
              )}

                <div>
                  <label htmlFor="employment_status">Employment Status:</label>
                  <select
                    className={styles.inputField}
                    id="employment_status"
                    name="employment_status"
                    value={newFaculty.employment_status || ""}
                    onChange={handleInputChange}
                  >
                    <option value="">Please Employment Status</option>
                    <option value="COS">COS - (24 units)</option>
                    <option value="full_time">Full-Time - (9 units)</option>
                    <option value="part_time">Part-Time - (9 units)</option>
                    <option value="permanent">Permanent - (24 units)</option>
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
              <b>Program:</b> {UserInfoData.program === "computer_science"
                ? "Computer Science"
                : UserInfoData.program === "information_technology"
                && "Information Technology" || "--"}
            </p>
          </div>
        </div>
      )}
      <ToastContainer />
    </div>
  );
};

export default ManageUsers;
