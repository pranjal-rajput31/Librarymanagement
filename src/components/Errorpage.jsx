import "./style.css"
import { Link } from "react-router-dom";
function Errorpage(){
    return (
        <div>
            <h1>404 Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Link to="/">Home Page</Link>
            <div>
            <img className="home-img" src="https://img.freepik.com/free-vector/bookstore-concept-illustration_114360-1921.jpg?w=826&t=st=1696227201~exp=1696227801~hmac=3b1f3e2f6292d3f4f5e2e1e6e4c3e5e6e4c3e5e6e4c3e5e6e4c3e5e6e4c3e5e6" alt="Bookstore Illustration"/>
            </div>
          
        </div>
    )   
}
export default Errorpage