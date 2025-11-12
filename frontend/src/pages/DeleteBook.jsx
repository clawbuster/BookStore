import React, {useState} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Spinner from '../../components/Spinner'
import BackButton from '../../components/BackButton';
import axios from 'axios'

const DeleteBook = () => {

  const {id} = useParams();
  const [loading ,setLoading] = useState(false);
  const Navigate = useNavigate();
  
  const handleDelete = () =>{
    setLoading(true);
    axios.delete(`http://localhost:5173/books/${id}`)
      .then(()=>{
        setLoading(false);
        Navigate('/');
      }).catch((error)=>{
        setLoading(false);
        console.log(error);
      })
  }

  return (
    <div>
      <h1>Delete Section:</h1>
      <BackButton></BackButton>
      {loading?(<Spinner></Spinner>):(
        <div>
          <h2>Are you sure u want to delete this book?</h2>
          <div>
            <button onClick={handleDelete}>Yes</button>
          </div>
        </div>
        
      )}
    </div>
  )
}

export default DeleteBook