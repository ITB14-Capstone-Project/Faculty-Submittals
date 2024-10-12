import { useState } from "react";

export const useChangePassword = () => {
  const [id, setId] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [typedNewPassword, setTypedNewPassword] = useState("");

  const handleChangePassword = async () => {
    const res = await fetch(`http://127.0.0.1:8000/api/changePassword/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        // 'Accept' : 'application/json',
        // 'Authorization' : `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({
        currentPassword: currentPassword,
        inputNewPassword: newPassword,
        reTypeNewPassword: typedNewPassword,
      }),
    });

    const data = await res.json();

    if (data.message === "Unauthenticated.") {
      if (data.message) {
        alert(data.message);
        return;
      }
    }

    switch (res.status) {
      case 404:
        alert(data.message);
        break;
      case 422:
        if (data.message.currentPassword) {
          const currentPassword = JSON.stringify(data.message.currentPassword);
          alert(currentPassword.substring(2, currentPassword.length - 2));
          return;
        } else if (data.message.inputNewPassword) {
          const inputNewPassword = JSON.stringify(
            data.message.inputNewPassword
          );
          alert(inputNewPassword.substring(2, inputNewPassword.length - 2));
          return;
        } else if (data.message.reTypeNewPassword) {
          const reTypeNewPassword = JSON.stringify(
            data.message.reTypeNewPassword
          );
          alert(reTypeNewPassword.substring(2, reTypeNewPassword.length - 2));
          return;
        }
        break;
      case 400:
        if (data.message) {
          const incorrectCurrentPassword = JSON.stringify(data.message);
          alert(
            incorrectCurrentPassword.substring(
              1,
              incorrectCurrentPassword.length - 1
            )
          );
          return;
        }
        break;

      case 201:
        alert(data.message);
        break;

      default:
        return "";
    }
  };

  return {
    handleChangePassword,
    setId,
    setCurrentPassword,
    setNewPassword,
    setTypedNewPassword,
  };
};

import { useEffect, useState } from "react";

export const useCurrentLoggedIn = () => {
  const [userProfile, setUserProfile] = useState([
    {
      image: null,
      number: "",
      gender: "",
      currentUsername: "",
      civilStatus: "",
      nationality: "",
      religion: "",
      dateofBirth: "",
      placeofBirth: "",
      residency: "",
    },
  ]);

  const getUserProfile = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/viewCurrentLoggedIn", {
      method: "GET",
      // headers: {
      //   Accept: "application/json",
      //   Authorization: `Bearer ${localStorage.getItem("token")}`,
      // },
    });

    let { data } = await res.json();

    if (res.ok) {
      setUserProfile({
        image: data.attachedImage,
        number: data.id,
        gender: data.gender,
        currentUsername: data.firstName + " " + data.lastName,
        civilStatus: data.civilStatus,
        nationality: data.nationality,
        religion: data.religion,
        dateofBirth: data.dateofBirth,
        placeofBirth: data.placeofBirth,
        residency: data.residency,
      });
    }
    return;
  };

  useEffect(() => {
    getUserProfile();
  }, []);

  return { userProfile };
};

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useFacultyMember = () => {
  const navigate = useNavigate();
  const [listMember, setListMember] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleViewDocument = (facultyId) => {
    localStorage.setItem("FacultMemberList", facultyId);
    navigate("/admin/faculty-member-list");
  };

  const getFacultyMember = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/admin/viewAllFaculties",
        {
          method: "GET",
          // headers: {
          //     'Accept': 'application/json',
          //     'Authorization': `Bearer ${localStorage.getItem('token')}`,
          // },
        }
      );

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      const { data } = await res.json();
      setListMember(
        data.map((value) => ({
          facultyId: value.id,
          title: `${value.firstName} ${value.lastName}`,
        }))
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    if (isMounted) getFacultyMember();
    return () => {
      isMounted = false;
    };
  }, []);

  return { listMember, handleViewDocument, loading, error };
};

import { useState, useEffect } from "react";

export const useFacultyMemberList = () => {
  const [documentList, setDocumentList] = useState([]);

  const [isApproved, setisApproved] = useState(false);
  const [isResubmit, setisResubmit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getDocument = async () => {
    setLoading(true); // Start loading
    setError(null); // Clear any previous errors

    try {
      const resData = await fetch("http://127.0.0.1:8000/api/viewSubmittals", {
        method: "GET",
        // headers: {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
      });

      // Check if the response is OK
      if (!resData.ok) {
        const errorData = await resData.json();
        throw new Error(errorData.message || "Error fetching documents");
      }

      const { facultySubmittals } = await resData.json();

      setDocumentList(
        facultySubmittals.map((submittals) => ({
          id: submittals.id,
          facultyId: submittals.facultyId,
          facultyName: submittals.firstName + " " + submittals.lastName, // Added space between names
          document: submittals.document,
          remarks: submittals.remarks,
        }))
      );
    } catch (error) {
      console.error(error);
      setError(error.message); // Set error message
    } finally {
      setLoading(false); // End loading
    }
  };

  const approveDocument = async (remarks, id) => {
    const res = await fetch(
      `http://127.0.0.1:8000/api/admin/approveDocument/${id}`,
      {
        method: "POST",
        // headers: {
        //   "Content-Type": "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
        body: JSON.stringify({ remarks }),
      }
    );

    const data = await res.json();

    switch (res.status) {
      case 200:
        if (data.message.remarks) {
          const remarks = JSON.stringify(data.message.remarks);
          alert(remarks.substring(2, remarks.length - 2));
        }
        setisApproved(true);
        break;

      case 422:
        if (data.message.remarks) {
          const remarks = JSON.stringify(data.message.remarks);
          alert(remarks.substring(2, remarks.length - 2));
        }
        setisApproved(false);

        break;

      default:
        if (data.message) {
          const message = JSON.stringify(data.message);
          alert(message.substring(1, message.length - 1));
        }
        setisApproved(false);
        break;
    }
  };

  const resubmitData = async (remarks, id) => {
    const res = await fetch(
      `http://127.0.0.1:8000/api/admin/resubmissionDocument/${id}`,
      {
        method: "POST",
        // headers: {
        //   "Content-Type": "application/json   ",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
        body: JSON.stringify({ remarks }),
      }
    );

    const data = await res.json();

    switch (res.status) {
      case 200:
        if (data.message.remarks) {
          const remarks = JSON.stringify(data.message.remarks);
          alert(remarks.substring(2, remarks.length - 2));
        }
        setisResubmit(true);

        break;
      case 422:
        if (data.message.remarks) {
          const remarks = JSON.stringify(data.message.remarks);
          alert(remarks.substring(2, remarks.length - 2));
        }
        setisResubmit(false);

        break;

      default:
        if (data.message) {
          const message = JSON.stringify(data.message);
          alert(message.substring(1, message.length - 1));
        }
        setisResubmit(false);

        break;
    }
  };

  useEffect(() => {
    getDocument();
  }, [isApproved, isResubmit]);

  return {
    documentList,
    setDocumentList,
    approveDocument,
    resubmitData,
    isApproved,
    isResubmit,
    loading,
    error,
  };
};

export const useForgotPassword = () => {
  const handleForgotPassword = async (
    currentPassword,
    newPassword,
    typedPassword,
    id
  ) => {
    const res = await fetch(`http://127.0.0.1:8000/api/forgotPassword/${id}`, {
      method: "PUT",
      // headers: {
      //     'Content-Type' : 'application/json',
      //     'Authorization' : `Bearer ${localStorage.getItem('token')}`
      // },
      body: JSON.stringify({
        currentPassword: currentPassword,
        inputNewPassword: newPassword,
        reTypeNewPassword: typedPassword,
      }),
    });

    const data = await res.json();

    switch (res.status) {
      case 404:
        const notFound = JSON.stringify(data.message);
        alert(notFound.substring(1, notFound.length - 1));
        break;

      case 422:
        if (data.message.currentPassword) {
          const currentPassword = JSON.stringify(data.message.currentPassword);
          alert(currentPassword.substring(2, currentPassword.length - 2));
          return;
        } else if (data.message.inputNewPassword) {
          const inputNewPassword = JSON.stringify(
            data.message.inputNewPassword
          );
          alert(inputNewPassword.substring(2, inputNewPassword.length - 2));
          return;
        } else if (data.message.reTypeNewPassword) {
          const reTypeNewPassword = JSON.stringify(
            data.message.reTypeNewPassword
          );
          alert(reTypeNewPassword.substring(2, reTypeNewPassword.length - 2));
          return;
        }
        break;

      case 400:
        const invalidData = JSON.stringify(data.message);
        alert(invalidData.substring(1, invalidData.length - 1));
        break;

      default:
        return "";
    }
  };
  return { handleForgotPassword };
};

export const useManageAssignLoad = () => {
  const assignLoad = async (email, documentLoad) => {
    const res = await fetch("http://127.0.0.1:8000/api/admin/assignedLoad", {
      method: "POST",
      // headers:{
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`
      // },
      body: JSON.stringify({ email, documentLoad }),
    });
    const data = await res.json();

    switch (res.status) {
      case 422:
        if (data.data.email) {
          const email = JSON.stringify(data.data.email);
          alert(email.substring(2, email.length - 2));
        } else if (data.data.documentLoad) {
          const documentLoad = JSON.stringify(data.data.documentLoad);
          alert(documentLoad.substring(2, documentLoad.length - 2));
        } else if (data.data.remarks) {
          const remarks = JSON.stringify(data.data.remarks);
          alert(remarks.substring(2, remarks.length - 2));
        }
        break;

      case 200:
        if (data.message) {
          const success = JSON.stringify(data.message);
          alert(success.substring(1, success.length - 1));
        }
        break;

      default:
        if (data.message) {
          const message = JSON.stringify(data.message);
          alert(message.substring(1, message.length - 1));
        }
        break;
    }
  };

  return { assignLoad };
};

import { useEffect, useState } from "react";

export const useManageRepositories = () => {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const formatDate = (date) => {
    const getDate = new Date(date);

    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const year = getDate.getFullYear();
    const month = months[getDate.getMonth()];
    const day = getDate.getDate();
    const time = getDate.getUTCHours();
    const minutes = getDate.getUTCMinutes();

    return `${month} ${day} ${year} @ ${time}:${minutes}`;
  };

  const getRepositories = async () => {
    setLoading(true); // Set loading state
    setError(null); // Reset error state

    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/admin/viewTeacherLoad",
        {
          method: "GET",
          // headers: {
          //   Accept: "application/json",
          //   Authorization: `Bearer ${localStorage.getItem("token")}`,
          // },
        }
      );

      const { data } = await res.json();

      switch (res.status) {
        case 200:
          setRepositories(
            data.map((value) => ({
              id: value.id,
              folderName: value.documentLoad,
              dateCreated: formatDate(value.created_at),
              createdBy: value.createdBy,
            }))
          );
          break;
        default:
          throw new Error("Failed to fetch repositories"); // Handle other status codes
      }
    } catch (error) {
      console.error(error);
      setError(error.message); // Set error message
    } finally {
      setLoading(false); // End loading
    }
  };

  useEffect(() => {
    getRepositories();
  }, []);

  return { repositories, loading, error };
};

import { useState, useEffect } from "react";

export const useManageRepositorieList = () => {
  const [assignLoad, setAssignLoad] = useState([]);

  const getFacultySubmittals = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/viewSubmittals", {
      method: "GET",
      // headers:{
      //     'Accept' : 'application/json',
      //     'Authorization' : `Bearer ${localStorage.getItem('token')}`
      // }
    });

    const { facultySubmittals } = await res.json();

    console.log(facultySubmittals);

    setAssignLoad(
      facultySubmittals.map((value) => ({
        facultyId: value.facultyId,
        facultyName: value.firstName + value.lastName,
        documentLoad: value.documentLoad,
        document: value.document,
        documentDescription: value.documentDescription,
        remarks: value.remarks,
      }))
    );
  };

  useEffect(() => {
    getFacultySubmittals();
  }, []);

  return { assignLoad };
};

import { useState, useEffect } from "react";

export const useManageTeacherLoad = () => {
  const FormatDate = (date) => {
    const getDate = new Date(date);

    const formatDate = getDate.toDateString();

    return `${formatDate}`;
  };

  const [TeacherLoad, setTeacherLoad] = useState([]);

  const [successCreated, setsuccessCreated] = useState(false);
  const [successDeleted, setsucessDeleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getTeacherLoad = async () => {
    setLoading(true); // Start loading
    setError(null); // Clear any previous errors

    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/admin/viewTeacherLoad",
        {
          method: "GET",
          // headers: {
          //   Accept: "application/json",
          //   Authorization: `Bearer ${localStorage.getItem("token")}`,
          // },
        }
      );

      // Check if the response is OK
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Error fetching teacher load");
      }

      const { data } = await res.json();
      setTeacherLoad(data.map((obj) => obj)); // Set the teacher load data
    } catch (error) {
      console.error(error);
      setError(error.message); // Set error message
    } finally {
      setLoading(false); // End loading
    }
  };

  const createTeacherLoad = async (handleInputChange) => {
    const res = await fetch(
      "http://127.0.0.1:8000/api/admin/createTeacherLoad",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Accept: "application/json",
          // Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(handleInputChange),
      }
    );

    const data = await res.json();

    switch (res.status) {
      case 400:
        if (data.message) {
          alert(data.message);
          setsuccessCreated(false);
        }
        break;
      case 201:
        if (data.message) {
          const message = JSON.stringify(data.message);
          alert(message.substring(1, message.length - 1));
          setsuccessCreated(true);
        }
        break;

      case 422:
        if (data.message.documentLoad) {
          const documentLoad = JSON.stringify(data.message.documentLoad);
          alert(documentLoad.substring(2, documentLoad.length - 2));
        } else if (data.message.fileFormat) {
          const fileFormat = JSON.stringify(data.message.fileFormat);
          alert(fileFormat.substring(2, fileFormat.length - 2));
        } else if (data.message.requiredFileName) {
          const requiredFileName = JSON.stringify(
            data.message.requiredFileName
          );
          alert(requiredFileName.substring(2, requiredFileName.length - 2));
        } else if (data.message.dueDate) {
          const dueDate = JSON.stringify(data.message.dueDate);
          alert(dueDate.substring(2, dueDate.length - 2));
        } else if (data.message.createdBy) {
          const createdBy = JSON.stringify(data.message.createdBy);
          alert(createdBy.substring(2, createdBy.length - 2));
        } else {
          if (data.message) {
            alert(data.message);
          }
        }
        setsuccessCreated(false);
        break;

      case 404:
        if (data.message) {
          const message = JSON.stringify(data.message);
          alert(message);
        }
        setsuccessCreated(false);
        break;

      default:
        setsuccessCreated(false);
        break;
    }
  };

  const deleteTeacherLoad = async (id) => {
    const res = await fetch(
      `http://127.0.0.1:8000/api/admin/deleteTeacherLoad/${id}`,
      {
        method: "DELETE",
        // headers: {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
      }
    );

    const data = await res.json();

    if (!res.ok) {
      if (data.message) {
        const message = JSON.stringify(data.message);
        alert(message.substring(1, message.length - 1));
      }
      setsucessDeleted(false);
    } else {
      if (data.message) {
        const message = JSON.stringify(data.message);
        alert(message.substring(1, message.length - 1));
      }
      setsucessDeleted(true);
    }
  };

  useEffect(() => {
    getTeacherLoad();
  }, [successCreated, successDeleted]);

  return {
    TeacherLoad,
    setTeacherLoad,
    FormatDate,
    deleteTeacherLoad,
    createTeacherLoad,
    successCreated,
    successDeleted,
    loading,
    error,
  };
};

import { useState, useEffect } from "react";

export const useMyCourses = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);
  const [loading, setLoading] = useState(false); // Loading state
  const [pieLoading, setPieLoading] = useState(false); // Loading state
  const [error, setError] = useState(null); // Error state

  const [facultyCount, setFacultyCount] = useState([]);
  const [adminCount, setAdminCount] = useState([]);
  const [documentList, setDocumentList] = useState([]);
  const [listMember, setListMember] = useState([]);

  const getSubmittals = async () => {
    setLoading(true); // Start loading
    setError(null); // Reset error

    try {
      const resData = await fetch("http://127.0.0.1:8000/api/viewSubmittals", {
        method: "GET",
        // headers: {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
      });

      if (!resData.ok) {
        throw new Error("Failed to fetch submittals");
      }

      const { facultySubmittals } = await resData.json();

      setDocumentList(
        facultySubmittals.map((docu) => ({
          folderId: docu.id,
          facultyId: docu.facultyId,
          courseCode: docu.documentLoad,
          courseDescription: docu.documentDescription,
          requiredFileName: docu.requiredFileName,
          document: docu.document ?? null,
          original_file_name: docu.original_file_name,
          createdBy: docu.createdBy,
          status: docu.remarks,
          dueDate: docu.dueDate,
          postedDate: docu.created_at,
        }))
      );

      setListMember(
        facultySubmittals.map((list) => ({
          id: list.id, // Ensure the id is unique
          title: list.documentLoad,
          description: list.documentDescription,
        }))
      );

      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      setError(error.message); // Set error message
      setIsSuccess(false);
    } finally {
      setLoading(false); // End loading
    }
  };

  const submitDocument = async (formData) => {
    const form = new FormData();
    Object.keys(formData).forEach((keys) => {
      form.append(keys, formData[keys]);
    });

    const res = await fetch(
      "http://127.0.0.1:8000/api/faculty/submitFacultyDocument",
      {
        method: "POST",
        // headers: {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
        body: form,
      }
    );

    const data = await res.json();

    if (!res.ok) {
      const failed = JSON.stringify(data.message);
      alert(failed);
      setIsSuccess(false);
    } else {
      const success = JSON.stringify(data.message);
      alert(success);
      setIsSuccess(true);
    }
  };

  const resubmitFacultyDocument = async (formData) => {
    const form = new FormData();
    Object.keys(formData).forEach((keys) => {
      form.append(keys, formData[keys]);
    });

    const res = await fetch(
      `http://127.0.0.1:8000/api/faculty/resubmitFacultyDocument`,
      {
        method: "POST",
        // headers: {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
        body: form,
      }
    );

    const data = await res.json();

    if (!res.ok) {
      const failed = JSON.stringify(data.message);
      alert(failed);
      setIsUpdated(false);
    } else {
      const success = JSON.stringify(data.message);
      alert(success);
      setIsUpdated(true);
    }
  };

  const countSubmittals = async () => {
    setLoading(true); // Start loading
    setError(null); // Reset error

    try {
      // Fetch currently logged-in user data
      const resCurrentlyLoggedIn = await fetch(
        "http://127.0.0.1:8000/api/viewCurrentLoggedIn",
        {
          method: "GET",
          // headers: {
          //   Accept: "application/json",
          //   Authorization: `Bearer ${localStorage.getItem("token")}`,
          // },
        }
      );

      if (!resCurrentlyLoggedIn.ok) {
        throw new Error("Failed to fetch current user data");
      }

      const { data } = await resCurrentlyLoggedIn.json();

      setPieLoading(true);

      // Fetch count of submittals based on the currently logged-in user
      const res = await fetch(
        `http://127.0.0.1:8000/api/countSubmittals/${data.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Accept: "application/json",
            // Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to fetch submittal counts");
      }

      const { facultyCount, adminCount } = await res.json();

      // Set faculty and admin counts
      setFacultyCount(
        facultyCount.map((faculty) => ({
          not_yet_submitted: faculty.not_yet_submitted,
          Resubmission: faculty.Resubmission,
          submitted: faculty.submitted,
          approved: faculty.approved,
          overall: faculty.overall,
        }))
      );

      setAdminCount(
        adminCount.map((admin) => ({
          not_yet_submitted: admin.not_yet_submitted,
          Resubmission: admin.Resubmission,
          submitted: admin.submitted,
          approved: admin.approved,
          overall: admin.overall,
        }))
      );
    } catch (error) {
      console.error(error);
      setError(error.message); // Set error message
    } finally {
      setLoading(false); // End loading
      setPieLoading(false);
    }
  };

  useEffect(() => {
    getSubmittals();
    countSubmittals();
  }, []);

  return {
    getSubmittals,
    documentList,
    setDocumentList,
    listMember,
    submitDocument,
    isSuccess,
    loading,
    error,
    resubmitFacultyDocument,
    isUpdated,
    facultyCount,
    setFacultyCount,
    adminCount,
    setAdminCount,
    pieLoading,
  };
};

export const useRegister = () => {
  const registerUser = async (formData) => {
    if (formData.password !== formData.confirmPassword) {
      alert("Password didn't match!");
      return;
    }
    const res = await fetch("http://127.0.0.1:8000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        gender: formData.gender,
        email: formData.email,
        password: formData.password,
        role: localStorage.getItem("Role"),
      }),
    });
    const data = await res.json();

    if (!res.ok) {
      if (data.message.firstName) {
        const firstName = JSON.stringify(data.message.firstName);
        const convert = firstName.substring(2, firstName.length - 2);
        alert(convert);
        return;
      } else if (data.message.lastName) {
        const lastName = JSON.stringify(data.message.lastName);
        const convert = lastName.substring(2, lastName.length - 2);
        alert(convert);
      } else if (data.message.gender) {
        const gender = JSON.stringify(data.message.gender);
        const convert = gender.substring(2, gender.length - 2);
        alert(convert);
        return;
      }
    } else {
      alert(data.message);
    }
  };
  return { registerUser };
};

import { useState, useEffect } from "react";

export const useUserManagement = () => {
  const [userList, setUserList] = useState([]);

  const [isRegistered, setisRegistered] = useState(false);
  const [isCreateDetails, setisCreateDetails] = useState(false);
  const [isUpdateDetails, setisUpdateDetails] = useState(false);
  const [isDeleteDetails, setisDeleteDetails] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getFaculties = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/admin/viewAllFaculties",
        {
          method: "GET",
          // headers: {
          //   Accept: "application/json",
          //   Authorization: `Bearer ${localStorage.getItem("token")}`,
          // },
        }
      );

      // Check if the response status is OK
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Error fetching faculties");
      }

      const { data } = await res.json();

      setUserList(
        data.map((user) => ({
          id: user.id,
          attachedImage: user.attachedImage,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          sex: user.gender,
          role: user.role,
          civilStatus: user.civilStatus,
          nationality: user.nationality,
          religion: user.religion,
          dateofBirth: user.dateofBirth,
          placeofBirth: user.placeofBirth,
          residency: user.residency,
        }))
      );
    } catch (error) {
      console.error(error);
      setError(error.message); // Set error message
      setIsSuccess(false);
    } finally {
      setLoading(false); // End loading
    }
  };

  const register = async (formdata) => {
    const res = await fetch("register", {
      method: "POST",
      // headers: {
      //   "Content-Type": "application/json",
      //   Authorization: `Bearer ${localStorage.getItem("token")}`,
      // },
      body: JSON.stringify({
        firstName: formdata.firstName,
        lastName: formdata.lastName,
        gender: formdata.gender,
        email: formdata.email,
        password: formdata.password,
        role: localStorage.getItem("Role"),
      }),
    });
    const data = res.json();
    if (!res.ok) {
      const message = data.message;
      alert(message);
      setisRegistered(false);
    } else if (data.message) {
      alert(data.message);
      setisRegistered(true);
    }
  };

  const createDetails = async (facultyUpdate) => {
    const formData = new FormData();
    Object.keys(facultyUpdate).forEach((key) => {
      formData.append(key, facultyUpdate[key]);
    });

    const res = await fetch("http://127.0.0.1:8000/api/admin/createDetails", {
      method: "POST",
      // headers: {
      //   Accept: "application/json",
      //   Authorization: `Bearer ${localStorage.getItem("token")}`,
      // },
      body: formData,
    });

    const data = await res.json();

    switch (res.status) {
      case 422:
        if (data.message.attachedImage) {
          const attachedImage = JSON.stringify(data.message.attachedImage);
          const convert = attachedImage.substring(2, attachedImage.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        }
        if (data.message.firstName) {
          const firstName = JSON.stringify(data.message.firstName);
          const convert = firstName.substring(2, firstName.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.lastName) {
          const lastName = JSON.stringify(data.message.lastName);
          const convert = lastName.substring(2, lastName.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.gender) {
          const gender = JSON.stringify(data.message.gender);
          const convert = gender.substring(2, gender.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.email) {
          const email = JSON.stringify(data.message.email);
          const convert = email.substring(2, email.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.password) {
          const password = JSON.stringify(data.message.password);
          const convert = password.substring(2, password.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.role) {
          const role = JSON.stringify(data.message.role);
          const convert = role.substring(2, role.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.civilStatus) {
          const civilStatus = JSON.stringify(data.message.civilStatus);
          const convert = civilStatus.substring(2, civilStatus.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.nationality) {
          const nationality = JSON.stringify(data.message.nationality);
          const convert = nationality.substring(2, nationality.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.dateofBirth) {
          const dateofBirth = JSON.stringify(data.message.dateofBirth);
          const convert = dateofBirth.substring(2, dateofBirth.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.placeofBirth) {
          const placeofBirth = JSON.stringify(data.message.placeofBirth);
          const convert = placeofBirth.substring(2, placeofBirth.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.residency) {
          const residency = JSON.stringify(data.message.residency);
          const convert = residency.substring(2, residency.length - 2);
          alert(convert);
          setisCreateDetails(false);
          return;
        } else if (data.message.email) {
          alert(data.message);
          setisCreateDetails(false);
          return;
        }
        break;

      case 201:
        if (data.message) {
          alert(data.message);
          setisCreateDetails(true);
        }
        break;

      case 400:
        if (data.message) {
          alert(data.message);
          setisCreateDetails(true);
        }
        break;

      case 500:
        if (data.message) {
          alert(data.message);
          setisCreateDetails(true);
        }
        break;

      default:
        break;
    }
  };

  const updateDetails = async (facultyUpdate, id) => {
    const formData = new FormData();
    Object.keys(facultyUpdate).forEach((key) => {
      formData.append(key, facultyUpdate[key]);
    });

    const res = await fetch(
      `http://127.0.0.1:8000/api/admin/updateDetails/${id}`,
      {
        method: "POST",
        // headers: {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
        body: formData,
      }
    );
    const data = await res.json();

    if (res.ok) {
      if (data.message) {
        alert(data.message);
        setisUpdateDetails(true);

        return;
      }
    }
    switch (res.status) {
      case 422:
        if (data.message.attachedImage) {
          const attachedImage = JSON.stringify(data.message.attachedImage);
          const convert = attachedImage.substring(2, attachedImage.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.firstName) {
          const firstName = JSON.stringify(data.message.firstName);
          const convert = firstName.substring(2, firstName.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.lastName) {
          const lastName = JSON.stringify(data.message.lastName);
          const convert = lastName.substring(2, lastName.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.gender) {
          const gender = JSON.stringify(data.message.gender);
          const convert = gender.substring(2, gender.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.email) {
          const email = JSON.stringify(data.message.email);
          const convert = email.substring(2, email.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.password) {
          const password = JSON.stringify(data.message.password);
          const convert = password.substring(2, password.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.role) {
          const role = JSON.stringify(data.message.role);
          const convert = role.substring(2, role.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.civilStatus) {
          const civilStatus = JSON.stringify(data.message.civilStatus);
          const convert = civilStatus.substring(2, civilStatus.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.nationality) {
          const nationality = JSON.stringify(data.message.nationality);
          const convert = nationality.substring(2, nationality.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.dateofBirth) {
          const dateofBirth = JSON.stringify(data.message.dateofBirth);
          const convert = dateofBirth.substring(2, dateofBirth.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.placeofBirth) {
          const placeofBirth = JSON.stringify(data.message.placeofBirth);
          const convert = placeofBirth.substring(2, placeofBirth.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        } else if (data.message.residency) {
          const residency = JSON.stringify(data.message.residency);
          const convert = residency.substring(2, residency.length - 2);
          alert(convert);
          setisUpdateDetails(false);

          return;
        }
        break;

      case 500:
        if (data.message) {
          alert(data.message);
          setisUpdateDetails(false);
        }
        break;

      default:
        if (data.message) {
          alert(data.message);
          setisUpdateDetails(false);
        }
        break;
    }
  };

  const deleteAccount = async (id) => {
    const res = await fetch(
      `http://127.0.0.1:8000/api/admin/deleteAccount/${id}`,
      {
        method: "DELETE",
        // headers: {
        //   Accept: "application/json",
        //   Authorization: `Bearer ${localStorage.getItem("token")}`,
        // },
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      setisDeleteDetails(false);
    } else {
      if (data.message) {
        alert(data.message);
        setisDeleteDetails(true);
      }
    }
  };
  useEffect(() => {
    getFaculties();
  }, [isRegistered, isCreateDetails, isDeleteDetails, isUpdateDetails]);

  return {
    userList,
    setUserList,
    createDetails,
    updateDetails,
    register,
    deleteAccount,
    loading,
    error,
  };
};

// import { useState } from "react";

// export const useLogin = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [error, setError] = useState("");

//   const login = async (username, password) => {
//     const res = await fetch("http://127.0.0.1:8000/api/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         email: username,
//         password: password,
//         role: localStorage.getItem("Role"),
//       }),
//     });

//     const data = await res.json();

//     console.log(data);

//     switch (res.status) {
//       case 200:
//         if (data.message) {
//           console.log("na trigger");
//           setIsAuthenticated(true);
//           localStorage.setItem("token", data.token);
//         }
//         break;
//       case 422:
//         if (data.message.email) {
//           setError(data.message.email);
//           setIsAuthenticated(false);
//           return;
//         } else if (data.message) {
//           setError(data.message);
//           setIsAuthenticated(false);
//           return;
//         }
//         break;

//       case 401:
//         if (data.message.email) {
//           setError(data.message.email);
//           setIsAuthenticated(false);
//           return;
//         } else if (data.message) {
//           setError(data.message);
//           setIsAuthenticated(false);
//           return;
//         }
//         break;

//       default:
//         break;
//     }
//   };
//   return { login, isAuthenticated, error };
// };

import { useState } from "react";

export const useLogin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const login = async (username, password, role) => {
    const res = await fetch("http://127.0.0.1:8000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: username,
        password: password,
        role: localStorage.getItem(`role_admin_as_${role}`),
      }),
    });

    const data = await res.json();

    if (res.status === 200) {
      setIsAuthenticated(true);
      localStorage.setItem("token", data.token);
      return true; // Login successful
    } else {
      setError(data.message || "Login failed");
      setIsAuthenticated(false);
      return false; // Login failed
    }
  };

  return { login, isAuthenticated, error };
};

import { useState } from "react";

export const useLoginForm = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null); // State to hold login data
  const [loading, setLoading] = useState(false); // Loading state to handle UI

  const login = async (email, password) => {
    setLoading(true); // Set loading to true while the request is ongoing
    try {
      const res = await fetch("http://127.0.0.1:8000/api/trylogin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      if (!res.ok) {
        throw new Error("Login failed! Please check your credentials.");
      }

      const responseData = await res.json();

      console.log("Response Data:", responseData); // Check what data is returned

      setIsAuthenticated(true); // Set authenticated to true
      setData(responseData); // Store response data
      setError(""); // Clear any previous errors
      return { responseData, isAuthenticated: true }; // Return the response data
    } catch (error) {
      setError(error.message); // Capture any errors
      setIsAuthenticated(false);
      setData(null); // Reset data on error
      return { responseData: null, isAuthenticated: false }; // Return null to indicate failure
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  return { error, login, data, loading }; // Return the data and loading state
};

const handleLogout = async (event) => {
  event.preventDefault();

  const res = await fetch("http://127.0.0.1:8000/api/logout", {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message);
    return;
  }

  alert(data.message);

  setTimeout(() => {
    localStorage.clear();
    window.location.href = props.logoutPath;
  }, 1000);
};

// import React, { useState } from "react";
// import { useLoginForm } from "../hooks/useLoginForm";
// import { useNavigate } from "react-router-dom";

// const LoginForm = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState(""); // Define local error state
//   const { login, error: loginError, isAuthenticated, loading } = useLoginForm(); // Get loading, isAuthenticated, and login from the hook
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(""); // Reset local error message

//     if (!email || !password) {
//       setError("Please enter both email and password");
//       return;
//     }

//     const responseData = await login(email, password); // Await the login and get response data

//     if (responseData) {
//       console.log("Authenticated", responseData);
//       console.log(responseData.isAuthenticated) // Use the data as needed
//       navigate("/keme"); // Navigate only if authenticated
//     } else {
//       setError("Login failed! Please check your credentials."); // Set error if not authenticated
//     }

//     // Optionally clear form after submission
//     setEmail("");
//     setPassword("");
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "400px",
//         margin: "0 auto",
//         padding: "20px",
//         border: "1px solid #ccc",
//         borderRadius: "5px",
//       }}
//     >
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <div style={{ marginBottom: "10px" }}>
//           <label>Email:</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={{ width: "100%", padding: "8px", marginTop: "5px" }}
//           />
//         </div>
//         <div style={{ marginBottom: "10px" }}>
//           <label>Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={{ width: "100%", padding: "8px", marginTop: "5px" }}
//           />
//         </div>
//         {error && <p style={{ color: "red" }}>{error}</p>} {/* Local error */}
//         {loginError && <p style={{ color: "red" }}>{loginError}</p>}{" "}
//         {/* Hook error */}
//         <button
//           type="submit"
//           style={{
//             padding: "10px 15px",
//             backgroundColor: "#28a745",
//             color: "#fff",
//             border: "none",
//             borderRadius: "5px",
//           }}
//           disabled={loading} // Disable button while loading
//         >
//           {loading ? "Logging in..." : "Login"} {/* Show loading state */}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default LoginForm;

// const navigate = useNavigate();
// const { login, isAuthenticated, error } = useLogin();
// const [username, setUsername] = useState("");
// const [password, setPassword] = useState("");
// const [role, setRole] = useState("");
// const [isAdmin, setIsAdminModal] = useState(false);
// const [isLoading, setIsLoading] = useState(false);

// useEffect(() => {
//   if (props.userType === "admin") {
//     setIsAdminModal(true);
//   }
// }, [props.userType]);

// const chooseAdminRole = (role) => {
//   localStorage.setItem(`role_admin_as_${role}`, role);
//   setRole(role);
//   setIsAdminModal(false);
// };

// const handleSubmit = async (event) => {
//   event.preventDefault();
//   setIsLoading(true); // Show loading state
//   const loginSuccessful = await login(username, password, role);

//   if (loginSuccessful) {
//     navigate(props.path);
//   } else {
//     setIsLoading(false); // Reset loading state if login fails
//   }
// };

{
  /* {isAdmin && (
          <div className={LoginCSS["modal"]}>
            <div className={LoginCSS["modal-content"]}>
              <h2>Select Admin Role</h2>
              <div className={LoginCSS["admin-role-cards"]}>
                {props.adminRole.map((value, index) => (
                  <button
                    key={index}
                    onClick={() => chooseAdminRole(value.role)}
                  >
                    <FaUserGraduate />
                    {value.role}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )} */
}

// import React, { useState, useEffect } from "react";
// import { FaUserGraduate } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import LoginCSS from "../styles/Login.module.css";
// import LogInImage from "../images/ccs-logo.png";
// import { useLogin } from "../hooks/useLogin";

// const LogIn = (props) => {
//   const navigate = useNavigate();
//   const { login, isAuthenticated, error } = useLogin();
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [isAdmin, setIsAdminModal] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     if (props.userType === "admin") {
//       setIsAdminModal(true);
//     }
//     localStorage.setItem("Role", props.userType);
//   }, [props.userType, props.path]);

//   const chooseAdminRole = (role) => {
//     switch (role) {
//       case "departmentChair":
//       case "dean":
//       case "secretary":
//         localStorage.setItem("Role", role);
//         setIsAdminModal(false);
//         break;

//       default:
//         localStorage.setItem("Role", props.userType);
//         break;
//     }
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     await login(username, password);

//     if (isAuthenticated) {
//       setIsLoading(true);
//       setTimeout(() => {
//         navigate(props.path);
//       }, 2000);
//     }
//   };

//   return (
//     <div className={LoginCSS["login-page"]}>
//       <div className={LoginCSS["login-form"]}>
//         <div className={LoginCSS["login-header"]}>
//           <img src={LogInImage} alt="DeptLogo" />
//           <h2>{props.userType} Login</h2>
//           <p>Document Submittals Monitoring System</p>
//         </div>

//         {isAdmin && (
//           <div className={LoginCSS["modal"]}>
//             <div className={LoginCSS["modal-content"]}>
//               <h2>Select Admin Role</h2>
//               <div className={LoginCSS["admin-role-cards"]}>
//                 {props.adminRole.map((value, index) => (
//                   <button
//                     key={index}
//                     onClick={() => {
//                       chooseAdminRole(value.role);
//                     }}
//                   >
//                     <FaUserGraduate />
//                     {value.role}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

//         <form id={LoginCSS["login-form"]} onSubmit={handleSubmit}>
//           {error && <div className={LoginCSS["error-message"]}>{error}</div>}

//           <input
//             type="text"
//             placeholder="Enter your username"
//             id={LoginCSS["input-username"]}
//             onChange={(event) =>
//               setUsername(event.target.value.trim().toLowerCase())
//             }
//             required
//           />

//           <input
//             type="password"
//             placeholder="Enter your password"
//             id={LoginCSS["input-password"]}
//             onChange={(event) =>
//               setPassword(event.target.value.trim().toLowerCase())
//             }
//             required
//           />

//           <button type="submit">
//             {isLoading ? <div className={LoginCSS["spinner"]} /> : "Login"}
//           </button>
//         </form>

//         <Link
//           to="/forgot-password"
//           className={LoginCSS["forgot-password-link"]}
//         >
//           Forgot Password?
//         </Link>

//         <div className={LoginCSS["signup-section"]}>
//           <p>Don't have an account?</p>
//           <Link to="/sign-up" className={LoginCSS["signup-link"]}>
//             Sign Up
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LogIn;

// import React, { useState } from 'react';
// import FacultyMemberCSS from '../styles/MyFacultyMember.module.css';
// import { IoSearch } from 'react-icons/io5';
// import { useFacultyMember } from '../hooks/useFacultyMember';

// const SubmittedRequirements = () => {

//   const { listMember , handleViewDocument ,  } = useFacultyMember();

//   const [searchTerm, setSearchTerm] = useState('');

//   const filteredMembers = listMember.filter(member =>
//     member.title.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div id={FacultyMemberCSS["MyFaculyMembers-table-container"]}>
//       <h2 className={FacultyMemberCSS["faculty-name"]}>Faculty Members</h2>
//       <IoSearch className={FacultyMemberCSS["search-icon"]} />
//       <input
//         type="text"
//         placeholder='Search...'
//         className={FacultyMemberCSS["search-bar"]}
//         value={searchTerm}
//         onChange={e => setSearchTerm(e.target.value)}
//       />
//       <table id={FacultyMemberCSS["MyFaculyMembers-table"]}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {filteredMembers.map((member, index) => (
//             <tr key={index}>
//               <td>{member.facultyId}</td>
//               <td>{member.title}</td>
//               <td>
//                   <button
//                   onClick={()=>{ handleViewDocument(member.facultyId)}}
//                   id={FacultyMemberCSS['view-documets-button']}>view documents</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default SubmittedRequirements;


// import React, { useState } from "react";
// import ManageUserCSS from "../styles/ManageUser.module.css";
// import { FaPlus, FaTrash, FaSearch } from "react-icons/fa";
// import { useUserManagement } from "../hooks/useUserManagement";
// import UseLoading from "../hooks/useLoading";

// const ManageUsers = () => {
//   const {
//     userList,
//     setUserList,
//     updateDetails,
//     createDetails,
//     deleteAccount,
//     isCreateDetails,
//     isDeleteDetails,
//     isUpdateDetails,
//     loading,
//     error,
//   } = useUserManagement();

//   const [searchContainer, setSearchContainer] = useState("");

//   const searchedContainer = userList.filter((value) =>
//     value.firstName !== searchContainer.toLowerCase()
//       ? value.firstName.includes(searchContainer.toLowerCase())
//       : []
//   );

//   const [modalIsOpen, setModalIsOpen] = useState(false);
//   const [userInfo, setUserInfo] = useState({
//     id: "",
//     attachedImage: null,
//     firstName: "",
//     lastName: "",
//     email: "",
//     sex: "",
//     role: "",
//     civilStatus: "",
//     nationality: "",
//     religion: "",
//     dateOfBirth: "",
//     placeOfBirth: "",
//     residency: "",
//   });
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [modalTitle, setModalTitle] = useState("Add New User");

//   const [viewModalOpen, setViewModalOpen] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);

//   const openModal = (userIndex, mode = "edit") => {
//     setIsEditMode(mode === "edit");
//     setModalTitle(mode === "edit" ? "Edit User" : "Add New User");

//     if (mode === "edit") {
//       const userToEdit = userList[userIndex];

//       setUserInfo({
//         id: userToEdit.id,
//         attachedImage: userToEdit.attachedImage,
//         firstName: userToEdit.firstName,
//         lastName: userToEdit.lastName,
//         email: userToEdit.email,
//         sex: userToEdit.sex,
//         role: userToEdit.role,
//         civilStatus: userToEdit.civilStatus,
//         nationality: userToEdit.nationality,
//         religion: userToEdit.religion,
//         dateOfBirth: userToEdit.dateofBirth,
//         placeOfBirth: userToEdit.placeofBirth,
//         residency: userToEdit.residency,
//       });
//     } else {
//       setUserInfo({
//         id: "",
//         attachedImage: null,
//         firstName: "",
//         lastName: "",
//         email: "",
//         sex: "",
//         role: "",
//         civilStatus: "",
//         nationality: "",
//         religion: "",
//         dateOfBirth: "",
//         placeOfBirth: "",
//         residency: "",
//       });
//     }

//     setModalIsOpen(true);
//   };

//   const openViewModal = (userId) => {
//     const user = userList.find((user) => user.id === userId);
//     setSelectedUser(user);
//     setViewModalOpen(true);
//   };

//   const closeModal = () => {
//     setModalIsOpen(false);
//     setViewModalOpen(false);
//   };

//   const handleUserInputChange = (event) => {
//     const { name, value } = event.target;

//     setUserInfo((prevState) => ({ ...prevState, [name]: value }));
//   };

//   const handleFileInput = (event) => {
//     const file = event.target.files[0];

//     if (file) {
//       setUserInfo((prevState) => ({
//         ...prevState,
//         attachedImage: file,
//       }));
//     }
//   };

//   const handleDeleteImage = (event) => {
//     const file = event.target.files;

//     if (!file) {
//       setUserInfo((prevState) => ({
//         ...prevState,
//         attachedImage: null,
//       }));
//     }
//   };

//   const saveUser = async () => {
//     const setUserInfo = {
//       attachedImage: userInfo.attachedImage,
//       firstName: userInfo.firstName,
//       lastName: userInfo.lastName,
//       gender: userInfo.sex,
//       email: userInfo.email,
//       password: userInfo.password,
//       role: userInfo.role,
//       civilStatus: userInfo.civilStatus,
//       nationality: userInfo.nationality,
//       religion: userInfo.religion,
//       dateofBirth: userInfo.dateOfBirth,
//       placeofBirth: userInfo.placeOfBirth,
//       residency: userInfo.residency,
//     };

//     if (isEditMode) {
//       await updateDetails(setUserInfo, userInfo.id);

//       if (isUpdateDetails) {
//         setUserList((prevUserList) =>
//           prevUserList.map((user) =>
//             user && user.id === userInfo.id ? setUserInfo : user
//           )
//         );
//       }
//     } else {
//       await createDetails(setUserInfo);

//       if (isCreateDetails) {
//         setUserList((prevUserList) => [...prevUserList, setUserInfo]);
//       }
//     }
//   };

//   const deleteUser = async (userId) => {
//     await deleteAccount(userId);

//     if (isDeleteDetails) {
//       setUserList((prevUserList) =>
//         prevUserList.filter((user) => user.id !== userId)
//       );

//       closeModal();
//     }
//   };
