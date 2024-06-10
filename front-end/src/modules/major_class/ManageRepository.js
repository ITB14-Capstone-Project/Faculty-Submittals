import { FaFolder } from 'react-icons/fa';
import '../styles/ManageRepository.css';

const ManageRepository = () => {

  const repo = [
    {repo: 'repository 1'},
    {repo: 'repository 2'},
    {repo: 'repository 3'},
    {repo: 'repository 4'},
    {repo: 'repository 5'},
    {repo: 'repository 6'},
  ];
  
  return (
    <div className='manage-repository'>
      <div className='action-container'>
        <button className='create'>create repository</button>
        <button className='view'>view repository</button>
        <button className='update'>update repository</button>
        <button className='delete'>delete repository</button>
      </div>
      <div className='repository-container'>
        {repo.map((item, index) => (
          <div className='folder' key={index}>
            <FaFolder size={50} />
            <h1>{item.repo}</h1>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManageRepository;
