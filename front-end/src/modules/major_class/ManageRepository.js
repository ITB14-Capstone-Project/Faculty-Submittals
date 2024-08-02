import React, { useState } from 'react';
import ManageRepositoryCSS from '../styles/ManageRepository.module.css';
import { FaFolder, FaFolderPlus } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { IoSearch } from "react-icons/io5";

const ManageRepository = () => {
  const [repositories, setRepositories] = useState([
    {
      id: 1,
      folderName: 'OBTL',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 2,
      folderName: 'OBTL',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 3,
      folderName: 'Examination',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 4,
      folderName: 'Learning Materials',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 5,
      folderName: 'Quizzes',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 6,
      folderName: 'OBTL',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 7,
      folderName: 'OBTL',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 8,
      folderName: 'Examination',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 9,
      folderName: 'Learning Materials',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
    {
      id: 10,
      folderName: 'Quizzes',
      dateCreated: 'June 06, 2024',
      createdBy: 'Department Chair',
      link: 'https://drive.google.com/drive/folders/1yOxPcf2viclLjimbTU1o1yVwrb7FfyQg?fbclid=IwZXh0bgNhZW0CMTAAAR3c0Nh9qWl1mhrbJuOh0F3Nyf9tQbMvHauKUgXUxFO6zTBqXJOLNxKd61o_aem_AYaGpli4lukrMDd52PjgEC70YU_27vvJcbJa2nArFL3yL8Xp97khguI59MnrPjOOpcOG1txpEqCtKU4LCBsVI0Cp',
    },
  ]);

  const [searchRepository, setSearchRepository] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [newLink, setNewLink] = useState('');
  const [currentRepository, setCurrentRepository] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleCreateRepository = () => {
    const newRepository = {
      id: repositories.length + 1,
      folderName: newFolderName,
      dateCreated: new Date().toLocaleDateString(),
      createdBy: 'Department Chair',
      link: newLink,
    };
    console.log(newRepository.link);
    setRepositories([...repositories, newRepository]);
    setNewFolderName('');
    setNewLink('');
    setIsModalOpen(false);
  };

  const handleUpdateRepository = () => {
    const updatedRepositories = repositories.map(repo =>
      repo.id === currentRepository.id ? { ...repo, folderName: newFolderName, link: newLink } : repo
    );
    setRepositories(updatedRepositories);
    setNewFolderName('');
    setNewLink('');
    setIsModalOpen(false);
    setIsEditing(false);
    setCurrentRepository(null);
  };

  const handleDeleteRepository = (id) => {
    const updatedRepositories = repositories.filter(repo => repo.id !== id);
    setRepositories(updatedRepositories);
  };

  const openModal = (repository = null) => {
    setIsModalOpen(true);
    if (repository) {
      setCurrentRepository(repository);
      setNewFolderName(repository.folderName);
      setNewLink(repository.link);
      setIsEditing(true);
    } else {
      setNewFolderName('');
      setNewLink('');
      setIsEditing(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setCurrentRepository(null);
  };

  const filteredRepositories = repositories.filter(repository => {
    return Object.values(repository).some(value =>
      value.toString().toLowerCase().includes(searchRepository.toLowerCase())
    );
  });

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

        {localStorage.getItem("Role") === 'secretary' ? ''
        : <div className={ManageRepositoryCSS['add-repository-container']}>
            <button onClick={() => openModal()}>
              Add New Folder
            </button>
          </div>
        }
        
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
              {localStorage.getItem('Role') !== 'secretary' && 

              <div className={ManageRepositoryCSS['folder-action']}>
                 <Link target='_blank' className={ManageRepositoryCSS['view']} to={item.link}>
                  View
                </Link>

                <button className={ManageRepositoryCSS['update']} onClick={() => openModal(item)}>update</button>
                <button className={ManageRepositoryCSS['delete']} onClick={() => handleDeleteRepository(item.id)}>delete</button>
              </div>
              }

            </div>
          ))
        }

      {localStorage.getItem('Role') !== 'secretary' && 
        <div className={`${ManageRepositoryCSS['folder']} ${ManageRepositoryCSS['add-new-repo']}`}>
          <button onClick={() => openModal()}>
            <FaFolderPlus className={ManageRepositoryCSS['add-icon']}/>
          </button>
        </div>
      }
      
      </div>
      {
        isModalOpen && (
          <div className={ManageRepositoryCSS['modal-overlay']}>
            <div className={ManageRepositoryCSS['repository-modal']}>
              <h2>{isEditing ? 'Update Repository' : 'Add New Repository'}</h2>
              <label>Folder Name</label>
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Input here..."
                id={ManageRepositoryCSS['folderName']}
              />
              <label>Google Drive Link</label>
              <input
                type="text"
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
                placeholder="Input here..."
                id={ManageRepositoryCSS['link']}
              />
              <div>
                <button onClick={isEditing ? handleUpdateRepository : handleCreateRepository}>
                  {isEditing ? 'Update' : 'Create'}
                </button>
                <button onClick={closeModal}>Cancel</button>
              </div>
            </div>
          </div>
        )
      }
    </div>  
  );
}

export default ManageRepository;


