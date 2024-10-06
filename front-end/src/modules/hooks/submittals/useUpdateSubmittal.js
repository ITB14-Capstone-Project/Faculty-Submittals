// import { useState } from "react";
// import axios from "axios";

// export const useUpdateSubmittal = () => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const updateSubmittal = async (id, updatedData) => {
//     setLoading(true);
//     try {
//       const response = await axios.put(
//         `http://127.0.0.1:8000/api/admin/submittals/${id}`,
//         updatedData
//       );
//       return response.data;
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { updateSubmittal, loading, error };
// };
