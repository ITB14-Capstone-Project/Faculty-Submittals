import { useState } from "react";
import axios from "axios";

export const useDeletePrivilege = () => {
  const [delete_privilege_loading, setDeleteLoading] = useState(false);
  const [delete_privilege_error, setDeleteError] = useState(null);

  const deletePrivilege = async (id, role, privilege) => {
    try {
      setDeleteLoading(true);

      const response = await axios.delete(
        `http://127.0.0.1:8000/api/admin/privileges`,{
          headers:{
               "Authorization" : `Bearer ${localStorage.getItem('token')}`
            },
          data: {
            user_id: id,  // The user ID
            role: role,  // The role of the user
            privilege: privilege,  // The privilege to delete
          }
        }
      );

      return response.data;  // Return success data from API
    } catch (err) {
      setDeleteError(err.message);  // Handle errors
      console.error("Delete privilege error:", err);
    } finally {
      setDeleteLoading(false);
    }
  };

  return { deletePrivilege, delete_privilege_loading, delete_privilege_error };
};
