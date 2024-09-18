import React, { useState } from 'react';
import MyCoursesCSS from '../styles/MyCourses.module.css';
import { IoSearch } from "react-icons/io5";
import { FaExclamationCircle, FaCheckCircle, FaQuestionCircle, FaTrash } from "react-icons/fa"; 
import { useMyCourses } from '../hooks/useMyCourses';

const CoursesList = () => {
    const { documentList, getSubmittals, setDocumentList, submitDocument, resubmitFacultyDocument, isSuccess, isUpdated } = useMyCourses();

    const FormatDate = (date) => {
        const getDate = new Date(date);
        return getDate.toDateString();
    }

    const handleAttachFile = (event, index) => {
        const file = event.target.files[0];
        setDocumentList(prevState => {
            return prevState.map((docu, idx) => (
                index === idx ? { ...docu, document: file } : docu
            ));
        });
    };

    const [searchDocument, setSearchDocument] = useState('');

    const filterDocument = documentList.filter(docu => searchDocument
        ? docu.courseCode.toLowerCase().includes(searchDocument.toLowerCase())
        : true
    );

    const handleClearFile = (index) => {
        const dialog = window.confirm('Are you sure you want to remove this file?');

        if (dialog) {
            alert('Successfully removed!');
            setDocumentList(prevState => {
                return prevState.map((docu, idx) => (
                    index === idx ? { ...docu, document: null } : docu
                ));
            });
        }
    };

    const handleSubmitFile = async (index) => {
        const documentsTobeSubmitted = documentList[index];

        await submitDocument({
            facultyId: documentsTobeSubmitted.facultyId,
            documentLoad: documentsTobeSubmitted.courseCode,
            document: documentsTobeSubmitted.document,
            documentDescription: documentsTobeSubmitted.courseDescription,
            flag: 'New'
        });

        if (isSuccess) {
            getSubmittals();
        }
    };

    const handleResubmitFile = async (facultyId, index) => {
        const documentsTobeReSubmitted = documentList[index];
        await resubmitFacultyDocument({
            facultyId: documentsTobeReSubmitted.facultyId,
            documentLoad: documentsTobeReSubmitted.courseCode,
            document: documentsTobeReSubmitted.document,
            documentDescription: documentsTobeReSubmitted.courseDescription,
            flag: 'Updated'
        }, facultyId);

        if (isUpdated) {
            getSubmittals();
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'submitted':
                return <FaCheckCircle className={MyCoursesCSS['check']} />;
            case 'not yet submitted':
                return <FaExclamationCircle className={MyCoursesCSS['danger']} />;
            case 'Resubmission':
                return <FaQuestionCircle className={MyCoursesCSS['resubmit']} />;
            default:
                return null;
        }
    };

    return (
        <div className={MyCoursesCSS['course-list']}>
            <div className={MyCoursesCSS['search-course-list']}>
                <IoSearch className={MyCoursesCSS['magnify-search']} />
                <input 
                    type='text' 
                    placeholder='Search'
                    value={searchDocument}
                    onChange={e => setSearchDocument(e.target.value)}
                />
            </div>

            <div className={MyCoursesCSS['course-list-header']}>
                <h1>Faculty Submittals</h1>
            </div>

            <div className={MyCoursesCSS['course-document-cards']}>
                {filterDocument.map((document, index) => (
                    <div key={index} className={MyCoursesCSS['document-card']}>
                        <div className={MyCoursesCSS['top-card']}>
                            <div className={MyCoursesCSS['top-left-card']}>
                                <h1>{document.courseCode}</h1>
                                <p><span><b>Required Filename:</b></span> {document.requiredFileName}</p>  
                                <p><span><b>Due Date:</b></span> {FormatDate(document.dueDate)}</p>  
                            </div>
                            <div className={MyCoursesCSS['top-right-card']}>
                                {getStatusIcon(document.status)}
                            </div>
                        </div>
                        
                        <div className={MyCoursesCSS['mid-card']}>   
                   {document.status === 'Resubmission' || document.status === 'not yet submitted' ? (
                      <>     
                               <button 
                                  className={document.document ? MyCoursesCSS['delete-file-button'] : MyCoursesCSS['none'] }
                                  onClick={() => handleClearFile(index)}
                                  >
                                <FaTrash style={{ display: 'flex', alignItems: 'center' }} />
                                </button>
                    </>
                    ) : null}

                      {document.status !== 'submitted' ? (
                            <>     
                                    <input
                                        value={document.document ? document.document.name ||  document.original_file_name  : 'Your file will appear here...'}
                                        type='text'
                                        disabled
                                    /> 

                                    {document.document ? (
                                        <>
                                                    {document.status !== 'Resubmission' ? (
                                                        <button 
                                                            className={MyCoursesCSS['submit-file-button']}
                                                            onClick={() => handleSubmitFile(index)}
                                                        >
                                                            Submit
                                                        </button>
                                                    ) : (
                                                        <button 
                                                            className={MyCoursesCSS['resubmit-file-button']} 
                                                            onClick={() => handleResubmitFile(document.facultyId, index)}
                                                        >
                                                            Resubmission
                                                        </button>
                                                    )}
                                        </>
                                    ) : (
                                        <label className={MyCoursesCSS['mid-card-button']}>
                                            Choose File  
                                            <input 
                                                type='file' 
                                                onChange={(e) => handleAttachFile(e, index)}                
                                            />
                                        </label>
                                    )}
                               
                            </>
                        ) : null}
                         </div>

                        <div className={MyCoursesCSS['bottom-card']}>
                            <h4><span>Assigned By:</span> {document.createdBy}</h4>
                            <p><span>Posted Date:</span> {FormatDate(document.postedDate)}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CoursesList;
