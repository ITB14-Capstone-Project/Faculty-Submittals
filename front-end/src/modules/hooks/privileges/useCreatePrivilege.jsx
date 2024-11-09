// import { useState } from "react";

// export const useCreatePrivilege = () => {
//   const [create_privilege_loading, setLoading] = useState(false);
//   const [create_privilege_error, setError] = useState(null);

//   const createPrivilege = async (privilegeData) => {

//     const { id, role: assignedBy, createPrivilegeContainer } = privilegeData;
//     const finalData = [];


//     Object.entries(createPrivilegeContainer).forEach(([role, privileges]) => {
//       privileges?.forEach(privilege => {
//           if (privilege) {
//               finalData.push({ user_id:id, assigned_by: assignedBy, role, privilege });
//             }
//         });
//   });

//     if (!finalData.length) {
//         finalData.push({ user_id:id, privilege: {}, assigned_by: assignedBy });
//     }


//     try {
//           for (const item of finalData) {
//             setLoading(true);
//              await fetch('http://127.0.0.1:8000/api/admin/privileges', {
//               method: 'POST',
//               headers: {
//                 "Content-Type": "application/json"
//               },
//               body: JSON.stringify({
//                 user_id: item.user_id,
//                 assigned_by: item.assigned_by,
//                 role: item.role,
//                 privilege: item.privilege
//               })
//             });
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
// };
// return { createPrivilege, create_privilege_loading, create_privilege_error };
// }