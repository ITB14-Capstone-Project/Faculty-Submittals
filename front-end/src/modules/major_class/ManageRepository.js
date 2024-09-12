import React, { useState } from 'react';
import ManageRepositoryCSS from '../styles/ManageRepository.module.css';
import { FaFolder } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { IoSearch } from "react-icons/io5";
import { useManageRepositories } from '../hooks/useManageRepositories';

const ManageRepository = () => {

  const { repositories  } = useManageRepositories();
  
  const [searchRepository, setSearchRepository] = useState('');

  const filteredRepositories = repositories.filter(repo=>(
    repo.folderName !== searchRepository.toUpperCase() 
   ?  
   repo.folderName.includes(searchRepository.toUpperCase()) 
   : [] ));

   const handleTargetFolderName = (docu) =>{

    localStorage.setItem('selectedFolder' ,  docu);

   }


  return (
    <div className={ManageRepositoryCSS['manage-repository']}>
      <div className={ManageRepositoryCSS['manage-repository-header']}>
        <div className={ManageRepositoryCSS['filter-repository']}>

        <IoSearch style={{"position": "absolute",
                          "margin-left": "10px"}}/>
          <input 
            value={searchRepository}
            onChange={e => setSearchRepository(e.target.value)}
            type='text' 
            style={{"padding": "5px 30px"}}
            placeholder='Search'/>
          
        </div>
        
      </div>
      <div className={ManageRepositoryCSS['repository-container']}>
        {
          filteredRepositories.map((item) => (
            <div className={ManageRepositoryCSS['folder']} key={item.id}>
              <div className={ManageRepositoryCSS['folder-header']}>
                <FaFolder className={ManageRepositoryCSS['folder-icon']}/>
                <h2>{item.folderName}</h2>
              </div>
              <div className={ManageRepositoryCSS['folder-body']}>
                <p><span><b>Date Created:</b></span> {item.dateCreated}</p>
                <p><span><b>Created By:</b></span> {item.createdBy}</p>
              </div>
          
              <div className={ManageRepositoryCSS['folder-action']}>
              <Link 
                    style={{textDecoration: 'none'}}
                    to="/admin/manage-repository-list">

                 <button 
                 className={ManageRepositoryCSS['view']}
                 onClick={()=>handleTargetFolderName(item.folderName)}
                 >
                    View 
                  </button>
                  
              </Link>  
              </div>
 
            </div>
          ))
        }

      </div>

    </div>  
  );
}

export default ManageRepository;


