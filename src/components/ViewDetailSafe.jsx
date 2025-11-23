import React from "react";
import "./style.css";
import { useParams, Link } from "react-router-dom";
import { useSelector } from 'react-redux'
import dummyBooks from "../utilities/dummyData";

// Safe detail view: looks up book in Redux store first, then falls back to dummyData.
// Renders a friendly "not found" message instead of throwing when a book is missing.
function ViewDetailSafe() {
	const { id } = useParams();
	const storeBooks = useSelector(state => state?.books?.items || []);
	const bookId = parseInt(id, 10);

	const book = storeBooks.find(b => b.id === bookId) || (dummyBooks || []).find(b => b.id === bookId);

	// Debugging help: uncomment if you need to inspect lookups in the console
	// console.log('ViewDetailSafe lookup', { bookId, storeCount: storeBooks.length, found: !!book, book });

	if (!book) {
		return (
			<div className="viewpage">
				<h2>Book not found</h2>
				<p>The book you're looking for doesn't exist or was removed.</p>
				<Link to="/browsebooks">← Back to Browse</Link>
			</div>
		);
	}

	return (
		<div className="viewpage">
			<h2>{book.title}</h2>
			<img src={book.cover} alt={book.title} style={{ maxWidth: '100%', borderRadius: 8 }} />
			<p><strong>Author:</strong> {book.author}</p>
			<p><strong>Category:</strong> {book.category}</p>
			<p><strong>Description:</strong> {book.description}</p>
			{book.rating && <p><strong>Rating:</strong> {book.rating} / 5</p>}
			<Link to="/browsebooks">← Back to Browse</Link>
		</div>
	);
}

export default ViewDetailSafe;

