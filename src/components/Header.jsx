import { Link } from "react-router-dom"
import "./style.css"
function Header() {
    return (
        <div className="nav-links">
                        <Link to="/">Home</Link>
                        <Link to="/browsebooks">Browse Books</Link>
                        <Link to="/add">Add Books</Link>
                        </div>
    );
}
export default Header;