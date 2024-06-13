import React, { useState } from 'react';
import '../styles/AddRequirements.css';

const AddRequirements = () => {
  const [requirements, setRequirements] = useState([
    { course: 'CCS112', filename: 'Learning Materials.pdf', description: 'Excepteur sint occaecat.', fileSize: 25, document: 'OBTLP', requiredFilename: 'Filename 1', dueDate: '2024-05-28' },
    { course: 'CCS112', filename: 'Exam.pdf', description: 'mollit anim id est laborum.', fileSize: 25, document: 'Exam', requiredFilename: 'Filename 2', dueDate: '2024-05-26' }
  ]);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentReqIndex, setCurrentReqIndex] = useState(null);
  const [currentReq, setCurrentReq] = useState({});

  const openModal = (index) => {
    setCurrentReqIndex(index);
    setCurrentReq(requirements[index]);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setCurrentReqIndex(null);
    setCurrentReq({});
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setCurrentReq({ ...currentReq, [name]: value });
  };

  const saveChanges = () => {
    const updatedRequirements = [...requirements];
    updatedRequirements[currentReqIndex] = currentReq;
    setRequirements(updatedRequirements);
    closeModal();
  };

  return (
    <div>
      <h2 id='dashboard-header'>Add Requirements</h2>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Filename</th>
            <th>Description</th>
            <th>File Size (MB)</th>
            <th>Document</th>
            <th>Required Filename</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {requirements.map((req, index) => (
            <tr key={index}>
              <td>{req.course}</td>
              <td>{req.filename}</td>
              <td>{req.description}</td>
              <td>{req.fileSize}</td>
              <td>{req.document}</td>
              <td>{req.requiredFilename}</td>
              <td>{req.dueDate}</td>
              <td>
                <button id="Addrequirements-edit-button" onClick={() => openModal(index)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div id="Addrequirements-modal" className={modalIsOpen ? "show" : ""}>
        <div id="Addrequirements-modal-content">
          <span id="Addrequirements-close" onClick={closeModal}>&times;</span>
          <h2>Edit Requirement</h2>
          <form>
            <label>
              Course:
              <input
                type="text"
                name="course"
                value={currentReq.course || ''}
                onChange={handleInputChange}
              />
            </label>
            <label>
              Filename:
              <input
                type="text"
                name="filename"
                value={currentReq.filename || ''}
                onChange={handleInputChange}
              />
            </label>
            <label>
              Description:
              <input
                type="text"
                name="description"
                value={currentReq.description || ''}
                onChange={handleInputChange}
              />
            </label>
            <label>
              File Size (MB):
              <input
                type="number"
                name="fileSize"
                value={currentReq.fileSize || ''}
                onChange={handleInputChange}
              />
            </label>
            <label>
              Document:
              <input
                type="text"
                name="document"
                value={currentReq.document || ''}
                onChange={handleInputChange}
              />
            </label>
            <label>
              Required Filename:
              <input
                type="text"
                name="requiredFilename"
                value={currentReq.requiredFilename || ''}
                onChange={handleInputChange}
              />
            </label>
            <label>
              Due Date:
              <input
                type="date"
                name="dueDate"
                value={currentReq.dueDate || ''}
                onChange={handleInputChange}
              />
            </label>
            <button type="button" id="save-button" onClick={saveChanges}>Save</button>
            <button type="button" id="cancel-button" onClick={closeModal}>Cancel</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddRequirements;
