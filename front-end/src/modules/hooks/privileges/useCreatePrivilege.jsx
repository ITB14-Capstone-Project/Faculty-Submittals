import { useState } from "react";
import axios from "axios";

export const useCreatePrivilege = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createPrivilege = async (privilegeData) => {
    setLoading(true);

  
    const getValuePrivileges = privilegeData.getValuePrivileges;
    let hasRole = false;

    for (const key in getValuePrivileges) {
      if (getValuePrivileges[key]) {
        hasRole = true;
        break; 
      }
    }

    const finalData = {
      id: privilegeData.id,
      privilege: hasRole ? getValuePrivileges : {}, 
      role: hasRole === privilegeData.role ? getValuePrivileges : '',
      assigned_by: privilegeData.role,
    };

    console.log(finalData);

    // try {
    //   const response = await axios.post(
    //     "http://127.0.0.1:8000/api/admin/privileges",
    //     privilegeData
    //   );
    //   return response.data;
    // } catch (err) {
    //   setError(err.message);
    // } finally {
    //   setLoading(false);
    // }
  };

  return { createPrivilege, loading, error };
};
