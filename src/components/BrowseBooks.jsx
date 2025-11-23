import { useState, useEffect } from "react";
import "./style.css";
import { Link, useParams } from "react-router-dom";
import { useSelector } from 'react-redux'
import Header from "./Header";
function BrowseBooks(){
    const { category } = useParams();
    const [searchText, setSearchText] = useState("");
    const storeBooks = useSelector(state => state.books.items);
    const [filteredBooks, setFilteredBooks] = useState(storeBooks);

    // Effect for handling category filtering
    useEffect(() => {
        let result = storeBooks;
        
        // Filter by category if present in URL
        if (category) {
            result = result.filter(book => 
                book.category.toLowerCase() === category.replace(/-/g, ' ').toLowerCase()
            );
        }
        setFilteredBooks(result);
    }, [category, storeBooks]);

    // Handle search input change
    function handleSearchInput(event) {
        setSearchText(event.target.value);
    }

    // Handle search button click
    function handleSearch() {
        // Start with all books
    let result = storeBooks;

        // Apply category filter if present
        if (category) {
            result = result.filter(book => 
                book.category.toLowerCase() === category.replace(/-/g, ' ').toLowerCase()
            );
        }

        // Apply search filter if text is present
        if (searchText) {
            const searchLower = searchText.toLowerCase();
            result = result.filter(book =>
                book.title.toLowerCase().includes(searchLower) ||
                book.author.toLowerCase().includes(searchLower)
            );
        }

        setFilteredBooks(result);
    }
    
return(
    <div>
        <Header/>
        <div className="search-section">
            <input 
                type="text" 
                placeholder="Search by Title or Author"
                value={searchText}
                onChange={handleSearchInput}
            />
            <button 
                onClick={handleSearch}
                className="search-button"
            >
                Search
            </button>
        </div>
        <div className="book-grid">
            {filteredBooks.map((book) => (
                <div className="bookbody" key={book.id}>
                    <img
                        src={book.cover}
                        alt={book.title}
                        style={{ width: '150px', height: 'auto', borderRadius: '6px' }}
                    />
                    <p>{book.title}</p>
                    <p>{book.author}</p>
                    <p className="category">{book.category}</p>
                    <Link to={`/book/details/${book.id}`}>View Details</Link>
                </div>
            ))}
        </div>
    </div>
)
}

export default BrowseBooks;