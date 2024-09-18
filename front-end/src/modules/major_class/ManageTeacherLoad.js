import React, { useState, useEffect } from 'react'
import ManageTeachingLoadCSS from '../styles/ManageTeachingLoad.module.css'
import { IoSearch } from 'react-icons/io5';
import { FaPlus } from 'react-icons/fa';
import { useManageTeacherLoad } from '../hooks/useManageTeacherLoad';
import MultiSelect from 'multiselect-react-dropdown'
import { useUserManagement } from '../hooks/useUserManagement';
import { useManageAssignLoad } from '../hooks/useManageAssignLoad';

const ManageTeacherLoad = () => {
  const { assignLoad } = useManageAssignLoad();
  const { TeacherLoad, FormatDate, deleteTeacherLoad, createTeacherLoad,
    successCreated , successDeleted} = useManageTeacherLoad();
  const { userList } = useUserManagement();

  const [isAddLoad, setAddLoad ] = useState(false);

  const [isAssigned , setAssigned] = useState(false);

  const [selectedDocumentLoad , setselectedDocumentLoad] = useState('')

  const [multipleFaculty , setMultipleFaculty] = useState([]);
  
  const [handleInputChange , setHandleInputChange] = useState(
    { 
      documentLoad:'',
      documentDescription:'',
      fileFormat: '',
      requiredFileName: '',
      dueDate: '',
      createdBy:''
    }
  );

  useEffect(()=>{
    setHandleInputChange(prevState=>(
      {
        ...prevState,
         createdBy: localStorage.getItem('Role')
      }))

  },[ ]);
  

  const handleAddLoad = () => {
 
    setAddLoad(true);
  }

  const handleDeleteLoad = async (id) => {  

    await deleteTeacherLoad(id);

    if(successDeleted){
      setHandleInputChange(prevState=>({...prevState ,
        documentLoad:'',
        documentDescription:'',
        fileFormat: '',
        requiredFileName: '',
        dueDate: '',
        createdBy:''
        }));
    }
  
  }
  const handleSubmitTeacherLoad = async () =>{

        await createTeacherLoad(handleInputChange)

      if(successCreated){

        setHandleInputChange(prevState=>({...prevState, handleInputChange}));
      }

  }

  const handleSubmitAssignLoad = async () =>{

      for(let i=0; i <= multipleFaculty.length-1; i++){
        await assignLoad(multipleFaculty[i].email, selectedDocumentLoad)
      }
  } 

  const handleAssignLoad = (documentLoad) => {
    setselectedDocumentLoad(documentLoad);
    setAssigned(true)
  }

  const[searchContainer , setSearchContainer ] = useState('');

  const searchedTeacherLoad = TeacherLoad.filter(load=>load.documentLoad 
    ? load.documentLoad.toUpperCase().includes(searchContainer.toUpperCase()) : [] )

  return (
    <div className={ManageTeachingLoadCSS['main-content']}>

   <div className={ManageTeachingLoadCSS['sub-content']}>
   <IoSearch id={ManageTeachingLoadCSS['search-icon']}/>
    <input
      type='text'
      id={ManageTeachingLoadCSS['search-bar']}
      placeholder='Search...'
      onChange={(e)=>setSearchContainer(e.target.value)}
    />
    
    <button onClick={handleAddLoad}>
    <FaPlus id={ManageTeachingLoadCSS['plus-icon']}/>
        Add New load
    </button>
  </div>   
    
    <table id={ManageTeachingLoadCSS['tabular-design']}>
          <thead> 
            <tr>
              <th>Id</th>
              <th>Document Load</th>
              <th>Document Description</th>
              <th>File</th>
              <th>Required File Name</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
    {searchedTeacherLoad.map((teachingLoad, index)=>(
      <tbody key={index}>
        <tr>
            <td>{teachingLoad.id}</td>
            <td>{teachingLoad.documentLoad}</td>
            <td>{teachingLoad.documentDescription}</td>
            <td>{teachingLoad.fileFormat}</td>
            <td>{teachingLoad.requiredFileName}</td>
            <td>{FormatDate(teachingLoad.dueDate)}</td>
            <td>
              <button onClick={()=>handleAssignLoad(teachingLoad.documentLoad)} name='Assign'>Assign</button>
              <button onClick={()=>handleDeleteLoad(teachingLoad.id)} name='Delete'>Delete</button>
            </td>
        </tr>
      </tbody>
    ))}
          
        </table>

    {isAddLoad ? 

    <div className={ManageTeachingLoadCSS['modal']}>
      
         <div className={ManageTeachingLoadCSS['modal-content']}>

         <div className={ManageTeachingLoadCSS['modal-close']}
              onClick={()=>setAddLoad(false)}
         >
           &times;
         </div>

         <h1 className={ManageTeachingLoadCSS['header']} >Add New </h1>
              <input
               type='text'
               name='documentLoad'
               onChange={(e)=>setHandleInputChange(prevState=>({...prevState , documentLoad: e.target.value.toUpperCase()}))}
               placeholder='Enter the Document Load'
             />

              <input
               type='text'
               name='documentDescription'
               onChange={(e)=>setHandleInputChange(prevState=>({...prevState , documentDescription: e.target.value.toUpperCase()}))}
               placeholder='Enter the Document Description'
             />


           <input
               type='text'
               name='fileFormat'
               onChange={(e)=>setHandleInputChange(prevState=>({...prevState , fileFormat: e.target.value}))}
               placeholder='Enter the File Format'
             />

           <input
               type='text'
               name='requiredFileName'
               onChange={(e)=>setHandleInputChange(prevState=>({...prevState , requiredFileName: e.target.value}))}
               placeholder='Enter the Required Filename'
             />

             <input
               type='date'
               name='dueDate'
               onChange={(e)=>setHandleInputChange(prevState=>({...prevState , dueDate: e.target.value}))}
               placeholder='Enter the Due Date'
             />

             <button  onClick={handleSubmitTeacherLoad} > Create </button>

       </div>
               
    </div>   
     
  : 
  
  isAssigned &&
    <div className={ManageTeachingLoadCSS['modal']}> 
        <div style={{height: '20rem'}} className={ManageTeachingLoadCSS['modal-content']}>
            <div className={ManageTeachingLoadCSS['modal-close']}
                onClick={()=>setAssigned(false)}
            >
              &times;
            </div>
            <h1 className={ManageTeachingLoadCSS['header']}>Select Faculty</h1>

            <MultiSelect 
              onSelect={(initializeSelected)=>setMultipleFaculty(initializeSelected)}
              onRemove={(initializeSelected)=>setMultipleFaculty(initializeSelected)}
              options={userList}
              displayValue='email'

            />

            <button style={{marginTop: '2rem'}} onClick={handleSubmitAssignLoad} >done</button>
            

        </div>
    </div> 
}



    
    </div>
  )
}

export default ManageTeacherLoad
