// import { useState } from "react";
// import axios from "axios";

// export const useDeleteSubmittal = () => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const deleteSubmittal = async (id) => {
//     setLoading(true);
//     try {
//       const response = await axios.delete(
//         `http://127.0.0.1:8000/api/admin/submittals/${id}`
//       );
//       return response.data;
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { deleteSubmittal, loading, error };
// };
