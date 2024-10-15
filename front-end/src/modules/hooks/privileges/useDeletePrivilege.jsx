import { useState } from "react";
import axios from "axios";

export const useDeletePrivilege = () => {
  const [delete_privilege_loading, setLoading] = useState(false);
  const [delete_privilege_error, setError] = useState(null);

  const deletePrivilege = async ( id, role, privilege ) => {
    // setLoading(true);

    console.log(id, privilege)
  //   try {
  //     const response = await axios.delete(
  //       `http://127.0.0.1:8000/api/admin/privileges/${id}`
  //     );
  //     return response.data;
  //   } catch (err) {
  //     setError(err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  };

  return { deletePrivilege, delete_privilege_loading, delete_privilege_error };
};
