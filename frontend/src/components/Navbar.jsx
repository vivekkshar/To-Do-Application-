import { Link } from 'react-router-dom'
import '../styles/Navbar.css'


const Navbar = () => {
  return (
    <div>
        <nav>
            <div>To Do App</div>
            <ul>
                <li><Link to="/">List</Link></li>
                <li><Link to="/add">Add Task</Link></li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar