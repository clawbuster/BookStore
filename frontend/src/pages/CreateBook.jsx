import React, {useState, useEffect} from 'react'
import BackButton from '../../components/BackButton';
import Spinner from '../../components/Spinner';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const Navigate = useNavigate();

  const save = () =>{
    const data = {
      title, author, publishYear
    };
    setLoading(true);
    axios.post(`http://localhost:5173/books`, data)
      .then(()=>{
        setLoading(false);
        Navigate('/');
      })
      .catch((error)=>{
        console.log(error);
        setLoading(false);
      })

  }


  return (
    <div>
      {loading?(<Spinner></Spinner>):(
        <div>
          <div>
            <label>Title</label>
            <input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} />
          </div>
          <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Author</label>
          <input
            type='text'
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2  w-full '
          />
        </div>
        <div className='my-4'>
          <label className='text-xl mr-4 text-gray-500'>Publish Year</label>
          <input
            type='number'
            value={publishYear}
            onChange={(e) => setPublishYear(e.target.value)}
            className='border-2 border-gray-500 px-4 py-2  w-full '
          />
        </div>
        <button className='p-2 bg-sky-300 m-8' onClick={save}>
          Save
        </button>
        </div>
      )}
    </div>
  )
}

export default CreateBook