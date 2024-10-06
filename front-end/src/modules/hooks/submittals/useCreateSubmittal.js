// import { useState } from "react";
// import axios from "axios";

// export const useCreateSubmittal = () => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const createSubmittal = async (submittalData) => {
//     setLoading(true);
//     try {
//       const response = await axios.post(
//         "http://127.0.0.1:8000/api/admin/submittals",
//         submittalData
//       );
//       return response.data;
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { createSubmittal, loading, error };
// };
