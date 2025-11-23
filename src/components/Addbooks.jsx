import React, { useState } from 'react';
import "./style.css";
import {useDispatch, useSelector} from "react-redux"; 
import { addBook, persistBooks, LOCAL_KEY } from '../store/booksSlice'
import { useNavigate } from 'react-router-dom'
import dummyBooks from '../utilities/dummyData'

function AddBooks() {
  const dispatch = useDispatch();
  const books = useSelector(state => state.books.items);
  const navigate = useNavigate();
  const [toastVisible, setToastVisible] = useState(false);
    
  function handleClick(event) {
    event.preventDefault();
    const form = event.target;
    // generate a simple unique id
    const maxId = books.length ? Math.max(...books.map(b => b.id)) : 0;
    const newBook = {
      id: maxId + 1,
      title: form.title.value,
      author: form.author.value,
      category: form.category.value,
      description: form.description.value,
      cover: form.cover.value
    };
    dispatch(addBook(newBook));
    console.log('New Book Added:', newBook);
    // also append to in-memory dummyData so module reflects added book
    try {
      // mutate the exported array (module singleton)
      dummyBooks.unshift(newBook)
    } catch {
      // ignore if dummyBooks isn't writable
    }
    // persist to localStorage as well
    try {
      persistBooks([ ...dummyBooks ])
    } catch {
      // fallback to direct localStorage write
      try { localStorage.setItem(LOCAL_KEY, JSON.stringify(dummyBooks)) } catch { /* ignore storage errors */ }
    }
    form.reset();
    // show confirmation toast then redirect
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
      navigate('/browsebooks');
    }, 1200);
    }
  return (
    <div>
      <form onSubmit={handleClick} className="add-book-form">
        <h2>Add New Book</h2>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input type="text" id="title" name="title" required />
          <label htmlFor="author">Author:</label>
          <input type="text" id="author" name="author" required />
          <label htmlFor="category">Category:</label>
          <input type="text" id="category" name="category" required />
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" required></textarea>
          <label htmlFor="cover">Cover URL:</label>
          <input type="url" id="cover" name="cover" required />
          <button type="submit">Add Book</button>
        </div>
      </form>

      {toastVisible && (
        <div className="toast">Book added successfully</div>
      )}
    </div>
  );
}

export default AddBooks;