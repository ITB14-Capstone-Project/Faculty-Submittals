// import React, { useState } from "react";
// import { FaSearch, FaArrowLeft } from "react-icons/fa";
// import { Link } from "react-router-dom";
// import ManageRepositoryCSS from "../styles/ManageRepositoryList.module.css";

// const ManageRepositoryList = () => {
//   const filterFolder = [].filter(
//     (folder) => folder.documentLoad === localStorage.getItem("selectedFolder")
//   );

//   const [searchContainer, setSearchContainer] = useState("");

//   const searchedLoad = [].filter((load) =>
//     load.facultyName.toLowerCase().trim() !==
//     searchContainer.toLowerCase().trim()
//       ? load.facultyName
//           .trim()
//           .toLowerCase()
//           .includes(searchContainer.trim().toLowerCase())
//       : []
//   );

//   return (
//     <div className={ManageRepositoryCSS["Manage-Repository-List"]}>
//       <h1 className={ManageRepositoryCSS["header"]}>
//         {localStorage.getItem("selectedFolder")}
//       </h1>

//       <FaSearch id={ManageRepositoryCSS["search-icon"]} />

//       <input
//         id={ManageRepositoryCSS["search-bar"]}
//         type="text"
//         placeholder="Search..."
//         onChange={(e) => setSearchContainer(e.target.value)}
//       />

//       <table id={ManageRepositoryCSS["table"]}>
//         <thead>
//           <th>ID</th>
//           <th>Faculty Name</th>
//           <th>Document Load</th>
//           <th>Document</th>
//           <th>Document Description</th>
//           <th>Remarks</th>
//         </thead>

//         {searchContainer
//           ? searchedLoad.map((value) => (
//               <tbody>
//                 <td>{value.facultyId || "--"}</td>
//                 <td>{value.facultyName || "--"}</td>
//                 <td>{value.documentLoad || "--"}</td>
//                 <td>
//                   <u>{value.document}</u> {!value.document && "--"}
//                 </td>
//                 <td>{value.documentDescription || "--"}</td>
//                 <td>{value.remarks || "--"}</td>
//               </tbody>
//             ))
//           : filterFolder.map((folder) => (
//               <tbody>
//                 <td>{folder.facultyId || "--"}</td>
//                 <td>{folder.facultyName || "--"}</td>
//                 <td>{folder.documentLoad || "--"}</td>
//                 <td>
//                   <u>{folder.document}</u> {!folder.document && "--"}
//                 </td>
//                 <td>{folder.documentDescription || "--"}</td>
//                 <td>{folder.remarks || "--"}</td>
//               </tbody>
//             ))}
//       </table>

//       <Link to="/admin/manage-repository/">
//         <button id={ManageRepositoryCSS["back-button"]}>
//           <FaArrowLeft /> Back
//         </button>
//       </Link>
//     </div>
//   );
// };

// export default ManageRepositoryList;
