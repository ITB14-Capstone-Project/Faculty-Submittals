import React, { useState } from 'react';
import '../styles/ManageRepository.css';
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
    <div className='manage-repository'>
      <div className='manage-repository-header'>
        <div className='filter-repository'>

        <IoSearch style={{"position": "absolute",
                          "margin": "13px",
                          "pointer-events": "none"}}/>
          <input 
            value={searchRepository}
            onChange={e => setSearchRepository(e.target.value)}
            type='text' 
            style={{"padding": "5px 30px"}}
             placeholder='Search'/>
          
        </div>

        {localStorage.getItem("Role") === 'secretary' ? ''
        : <div className='add-repository-container'>
            <button onClick={() => openModal()}>
              Add New Folder
            </button>
          </div>
        }
        
      </div>
      <div className='repository-container'>
        {
          filteredRepositories.map((item) => (
            <div className='folder' key={item.id}>
              <div className='folder-header'>
                <FaFolder className='folder-icon'/>
                <h2>{item.folderName}</h2>
              </div>
              <div className='folder-body'>
                <p><span><b>Date Created:</b></span> {item.dateCreated}</p>
                <p><span><b>Created By:</b></span> {item.createdBy}</p>
              </div>
              {localStorage.getItem('Role') !== 'secretary' && 

              <div className='folder-action'>
                 <Link target='_blank' className='view' to={item.link}>
                  View
                </Link>

                <button className='update' onClick={() => openModal(item)}>update</button>
                <button className='delete' onClick={() => handleDeleteRepository(item.id)}>delete</button>
              </div>
              }

            </div>
          ))
        }

      {localStorage.getItem('Role') !== 'secretary' && 
        <div className='folder add-new-repo'>
          <button onClick={() => openModal()}>
            <FaFolderPlus className='add-icon'/>
          </button>
        </div>
      }
      
      </div>
      {
        isModalOpen && (
          <div className='modal-overlay'>
            <div className='repository-modal'>
              <h2>{isEditing ? 'Update Repository' : 'Add New Repository'}</h2>
              <label htmlFor='folderName'>Folder Name</label>
              <input
                type="text"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Input here..."
                id='folderName'
              />
              <label htmlFor='link'>Google Drive Link</label>
              <input
                type="text"
                value={newLink}
                onChange={(e) => setNewLink(e.target.value)}
                placeholder="Input here..."
                id='link'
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


