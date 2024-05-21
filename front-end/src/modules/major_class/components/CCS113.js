import React, { useState } from 'react';
import '../../styles/Course.css';
import '../../styles/HMN101.css';

const CCS113 = ({ onFileAttach }) => {
  const [attachedFiles1, setAttachedFiles1] = useState([]);
  const [attachedFiles2, setAttachedFiles2] = useState([]);
  const [attachedFiles3, setAttachedFiles3] = useState([]);

  const attachFile1 = (fileName) => {
    setAttachedFiles1([...attachedFiles1, fileName]);
    if (onFileAttach && typeof onFileAttach === 'function') {
      onFileAttach([...attachedFiles1, fileName]);
    }
  };

  const attachFile2 = (fileName) => {
    setAttachedFiles2([...attachedFiles2, fileName]);
    if (onFileAttach && typeof onFileAttach === 'function') {
      onFileAttach([...attachedFiles2, fileName]);
    }
  };

  const attachFile3 = (fileName) => {
    setAttachedFiles3([...attachedFiles3, fileName]);
    if (onFileAttach && typeof onFileAttach === 'function') {
      onFileAttach([...attachedFiles3, fileName]);
    }
  };

  const deleteFile1 = (index) => {
    const updatedFiles = [...attachedFiles1];
    updatedFiles.splice(index, 1);
    setAttachedFiles1(updatedFiles);
  };

  const deleteFile2 = (index) => {
    const updatedFiles = [...attachedFiles2];
    updatedFiles.splice(index, 1);
    setAttachedFiles2(updatedFiles);
  };

  const deleteFile3 = (index) => {
    const updatedFiles = [...attachedFiles3];
    updatedFiles.splice(index, 1);
    setAttachedFiles3(updatedFiles);
  };

  const handleFileSelect1 = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileName = file.name;
      attachFile1(fileName);
    }
  };

  const handleFileSelect2 = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileName = file.name;
      attachFile2(fileName);
    }
  };

  const handleFileSelect3 = (event) => {
    const file = event.target.files[0];
    if (file) {
      const fileName = file.name;
      attachFile3(fileName);
    }
  };

  const handleSubmit = () => {
    const confirmSubmission = window.confirm("Are you sure you want to submit?");
    if (confirmSubmission) {
      localStorage.setItem('attachedFiles1', JSON.stringify(attachedFiles1));
      localStorage.setItem('attachedFiles2', JSON.stringify(attachedFiles2));
      localStorage.setItem('attachedFiles3', JSON.stringify(attachedFiles3));
      setAttachedFiles1([]);
      setAttachedFiles2([]);
      setAttachedFiles3([]);
      alert('Files submitted:', attachedFiles1, attachedFiles2, attachedFiles3);
    } 
  };

  return (
    <div className='submission-matrics'>
      <table>
        <thead>
          <tr>
            <th>Document</th>
            <th>Filename Format</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>File 1</td>
            <td>OBTL</td>
            <td>May 24, 2024</td>
            <td><span className="done">Done</span></td>
            <td>
              <label htmlFor="fileInput1" className="custom-file-upload">
                Attach File
                <input id="fileInput1" type="file" onChange={handleFileSelect1} />
              </label>
              {attachedFiles1.map((file, index) => (
                <div key={index} className="attached-file">
                  <span>Attached File: {file}</span>
                  <button className="delete-button" onClick={() => deleteFile1(index)}>Delete</button>
                </div>
              ))}
            </td>
          </tr>
          <tr>
            <td>File 2</td>
            <td>Exam</td>
            <td>May 24, 2024</td>
            <td><span className="done">Done</span></td>
            <td>
              <label htmlFor="fileInput2" className="custom-file-upload">
                Attach File
                <input id="fileInput2" type="file" onChange={handleFileSelect2} />
              </label>
              {attachedFiles2.map((file, index) => (
                <div key={index} className="attached-file">
                  <span>Attached File: {file}</span>
                  <button className="delete-button" onClick={() => deleteFile2(index)}>Delete</button>
                </div>
              ))}
            </td> 
          </tr>
          <tr>
            <td>File 3</td>
            <td>Certificate</td>
            <td>May 24, 2024</td>
            <td><span className="pending">Pending...</span></td>
            <td> 
              <label htmlFor="fileInput3" className="custom-file-upload">
                Attach File
                <input id="fileInput3" type="file" onChange={handleFileSelect3} />
              </label>
              {attachedFiles3.map((file, index) => (
                <div key={index} className="attached-file">
                  <span>Attached File: {file}</span>
                  <button className="delete-button" onClick={() => deleteFile3(index)}>Delete</button>
                </div>
              ))}
            </td>
          </tr>
        </tbody>
      </table>
      <button className="submit-button" onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default CCS113;
