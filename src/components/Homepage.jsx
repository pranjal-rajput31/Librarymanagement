import { Link } from "react-router-dom"
import "./style.css"
import books from "../utilities/dummyData"
import AddBooks from "./Addbooks";
import Header from "./Header";
function Homepage(){
const categories = [
  "Fiction",
  "Non-Fiction",
  "Science Fiction",
  "Biographies",
  "Mystery",
  "Self-Help"
];
    return (
        <div>
                <Header/>
                <div className="mssg">
                <h1>Welcome to the Bookstore</h1>
                <p>Discover a variety of books and manage your collection with ease.</p>
                </div>
                <div className="main">
                    
                    <div>
                    <h2>Book Category</h2>
                    {/* book category */}
                    <ul className="categories">
                    {categories.map((cat) => (
                        <li key={cat}>
                        <Link to={`/books/${cat.toLowerCase().replace(/\s+/g, '-')}`}>{cat}</Link>
                        </li>
                    ))}
                    </ul>
                    </div>
                    <div>
                        <h2 style={{textAlign:"center"}}>Popular Books</h2>
                        <div className="book-grid">
                        {books.slice(0, 6).map((book) => (
                            <div className="bookbody" key={book.id}>
                            <img
                                src={book.cover}
                                alt={book.title}
                                style={{ width: '150px', height: 'auto', borderRadius: '6px' }}
                            />
                            <p>{book.title}</p>
                            <p>{book.author}</p>
                            <Link to={`/book/details/${book.id}`}>View Details</Link>
                            </div>
                        ))}
                        </div>
     

                    </div>
            
        </div>
        </div>
    )   
}
export default Homepage