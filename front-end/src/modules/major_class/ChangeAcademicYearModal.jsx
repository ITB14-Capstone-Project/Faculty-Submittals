import React, { useState, useContext, useEffect } from 'react'
import styles from "../styles/ManageAcademicYear.module.css";
import ManageUserCSS from "../styles/ManageUser.module.css";
import SetDocumentsCSS from "../styles/SetDocuments.module.css";
import UseLoading from "../hooks/useLoading";

import { useToastMessage } from "../hooks/useToastMessage";
import { ToastContainer } from "react-toastify";
import { useConfirmation } from "../hooks/useConfirmation"

import { useChangeAcademicYear } from "../hooks/academic-year/useChangeAcademicYear";
import { useFetchAcademicYear } from '../hooks/academic-year/useFetchAcademicYear';

const ChangeAcademicYearModal = ({ isChangeAcademicOpen, isChangeAcademicClose }) => {
  if (!isChangeAcademicOpen) return null;

  const { notify } = useToastMessage()

  const { showPromptAcademicYear } = useConfirmation()
  const { academicYear, fetchAcademicYearLoading} = useFetchAcademicYear()

  const { changeAcademicYear, changeAcademicYearError, changeAcademicYearSuccess } = useChangeAcademicYear()
  
  const [YearSemestertoChange, setYearSemestertoChange] = useState("");

  const [academicYears, setAcademicYears] = useState([
    {
      id: '',
      startYear:'', 
      endYear: '',
      semester: ''
    }]);

  const handleaChangingYearSemesterChange = (event) => {
    setYearSemestertoChange(event.target.value);
  };

    const handlechangeAcademicYear = async (id) => {
        
      const confirmDialog = await showPromptAcademicYear()
    
      if(confirmDialog){
        await changeAcademicYear(id)
      }
  };

  useEffect(()=>{

    if (academicYear) {
      setAcademicYears(academicYear.map(ay => ({
        id: ay.id,
        startYear: ay.start_year,
        endYear: ay.end_year,
        semester: ay.semester
      })));
      
    }
    
    if(changeAcademicYearSuccess){
      notify('success', changeAcademicYearSuccess)

      setTimeout(()=>{
        window.location.reload()
      }, 1000)
    
    } else if(changeAcademicYearError){
      notify('error', changeAcademicYearError)
    }

  }, [academicYear, changeAcademicYearError, changeAcademicYearSuccess])

  return (
    <>
    
    {fetchAcademicYearLoading && (
      <div className={SetDocumentsCSS.modal}  >
           <UseLoading height={50} width={50}/>
     </div>
      )}
        <div className={ManageUserCSS['modal']}>
        <div className={ManageUserCSS['modalContent']}>
          <span 
            className={ManageUserCSS['close']} 
            style={{ color: 'black' }}
            onClick={isChangeAcademicClose}
            >
            &times;
          </span>

          <h2 className={styles.dropdownLabel}>Change Academic Year</h2>

          <label 
            style={{ marginTop: "30px"}}
            htmlFor="year-semester" 
            className={styles.dropdownLabel}
          >
            Select Year & Semester
          </label>

          <select
            id="year-semester"
            value={YearSemestertoChange}
            onChange={handleaChangingYearSemesterChange}
            className={styles.dropdown}
            >
      
            <option value=''>Select Here...</option>
          
            {academicYears.map((data) => (
              <option
              key={data.id} 
              value={data.id}
              >
                {data.startYear}-{data.endYear} - {data.semester === 'first_semester' ? 'First Semester' : data.semester === 'second_semester' && 'Second Semester'}
              </option>
            ))}

          </select>

          <button 
            onClick={() => handlechangeAcademicYear(YearSemestertoChange)} 
            className={`${styles.button} ${styles.addButton}`}
            >
            Change 
          </button>
          <ToastContainer />
        </div>
      </div>
        </>
  )

}

export default ChangeAcademicYearModal