import '../styles/ManageRepository.css'

const ManageRepository = () => {
  return (
    <div className='manage-repository'>
      <div className='action-container'>
        <button className='create'>create repository</button>
        <button className='view'>view repository</button>
        <button className='update'>update repository</button>
        <button className='delete'>delete repository</button>
      </div>
      <div className='repository-container'>
        <div className='folder'>
          <h1>repository 1</h1>
        </div>
        <div className='folder'>
          <h1>repository 2</h1>
        </div>
        <div className='folder'>
          <h1>repository 3</h1>
        </div>
        <div className='folder'>
          <h1>repository 4</h1>
        </div>
        <div className='folder'>
          <h1>repository 5</h1>
        </div>
      </div>
    </div>
  )
}

export default ManageRepository