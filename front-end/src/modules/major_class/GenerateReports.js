import React, { useState } from 'react';
import '../styles/GenerateReports.css';


const GenerateReports = () => {

  const [isGenerating, setIsGenerating] = useState(false);
  const fields = [
    { Course: "CCS112", Filename: 'Learning Materials.pdf', description: 'Excepteur sint occaecat.', fileSize: 25, document: 'OBTLP', requiredFilename: 'Filename 1', dueDate: 'May 28, 2024' },
    { Course: "CCS112", Filename: 'Exam.pdf', description: 'mollit anim id est laborum.', fileSize: 25, document: 'Exam', requiredFilename: 'Filename 2', dueDate: 'May 26, 2024' }, 
  ];

  const handleGenerateReport = () => {
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      alert(`Portfolio Generated Successfully`); 
    }, 2000);
  };

  return (
    <>
    {/* <select>
      <option value="option1">Option 1</option>
      <option value="option2">Option 2</option>
      <option value="option3">Option 3</option>
    </select> */}
    <div className="generate-reports-container">
      
      <h1>Repository 1</h1>

        <table>
          <thead>
            <tr>           
              <th>Course</th>
              <th>Filename</th>
              <th>Description</th>
              <th>File Size</th>
              <th>Document</th>
              <th>Required Filename</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field, index) => (
              <tr key={index}>
                <td>{field.Course}</td>
                <td>{field.Filename}</td>
                <td>{field.description}</td>
                {field.fileSize && (
                  <td>
                    <div>
                      <label>File Size (MB): </label>
                      <input
                        type="text"
                        id={`fileSize_${index}`}
                        value={`${field.fileSize} MB`}
                        readOnly
                        className="file-size-display"
                      />
                    </div>
                  </td>
                )}
                <td>{field.document}</td>
                <td>{field.requiredFilename}</td>
                <td>{field.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>


      <button onClick={handleGenerateReport} disabled={isGenerating} className="generate-button">
        {isGenerating ? 'Generating Report...' : 'Generate Report'}
      </button>
    </div>
    </>
  );
};


export default GenerateReports;