import books from "../utilities/dummyData";
import "./style.css";
import {useParams,Link} from "react-router-dom";

function Viewdetail(){

const { id } = useParams();
const book = books.find(b => b.id === parseInt(id));
console.log(book)
    return (
        <>
        
    <div className="viewpage">
      <h2>{book.title}</h2>
      <img src={book.cover} alt="image" width="100px" height="400px"/>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Description:</strong> {book.description}</p>
      <p><strong>Rating:</strong> {book.rating} 5⭐</p>
      <Link to="/browsebooks">← Back to Browse</Link>
    </div>


        
        </>
    )   
}
export default Viewdetail;