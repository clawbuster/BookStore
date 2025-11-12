import React, {useState, useEffect} from 'react'
import Spinner from '../../components/Spinner'
import BackButton from '../../components/BackButton';
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'


const UpdateBook = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publishYear, setPublishYear] = useState('');
  const [loading, setLoading] = useState(false);
  const {id} = useParams();
  const Navigate = useNavigate();

  useEffect(()=>{
    setLoading(true);
    axios.get(`http://localhost:5173/books/${id}`)
      .then((response)=>{
        setTitle(response.data.title);
        setAuthor(response.data.author);
        setPublishYear(response.data.publishYear);
        setLoading(false);
      }).catch((error)=>{
        setLoading(false);
        console.log(error);
      })
  }, []);

  const edit = () =>{
    const data = {
      title, author, publishYear,
    };

    setLoading(true);
    axios.put(`http://localhost:5555/books/${id}`, data)
      .then(()=>{
        setLoading(false);
        Navigate('/');
      }).catch((error)=>{
        console.log(error);
        setLoading(false);
      })
  };

  return (
    <div>
      {loading?(<Spinner></Spinner>):(
        <div>
          <div>
            <label>Title</label>
            <input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} />
          </div>
          <div>
            <label>Author</label>
            <input type="text" value={author} onChange={(e)=>{setAuthor(e.target.value)}} />
          </div>
          <div>
            <label>Year</label>
            <input type="text" value={publishYear} onChange={(e)=>{setPublishYear(e.target.value)}} />
          </div>
          <button onClick={edit}>
            edit
          </button>
        </div>
      )}
    </div>
  )
}

export default UpdateBook