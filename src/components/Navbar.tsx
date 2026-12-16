import {Link} from 'react-router-dom'
import '../css/Navbar.css'
export default function Navbar(){
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">App Logo</Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className='nav-link'>Home</Link>
                <Link to="/fav" className='nav-link'>Favourites</Link>
            </div>
        </nav>
    )
}