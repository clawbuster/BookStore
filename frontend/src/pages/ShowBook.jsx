import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import BackButton from '../../components/BackButton';
import Spinner from '../../components/Spinner';

const ShowBook = () => {
  const [book, setBook] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:5173/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return <div>Error loading book: {error.message}</div>;
  }

  return (
    <div>
      <BackButton />
      <div>
        <div>
          <span>{book._id}</span>
        </div>
        <div>
          <span>{book.title}</span>
        </div>
        <div>
          <span>{book.author}</span>
        </div>
        <div>
          <span>{book.publishYear}</span>
        </div>
        <div>
          <span>{new Date(book.createdAt).toString()}</span>
        </div>
        <div>
          <span>{new Date(book.updatedAt).toString()}</span>
        </div>
      </div>
    </div>
  );
};

export default ShowBook;
