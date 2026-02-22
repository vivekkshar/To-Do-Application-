import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Addtask from './components/Addtask.jsx'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Tasklist from './components/Tasklist.jsx';
import Updatetask from './components/Updatetask.jsx';
import Signup from './components/Signup.jsx';
import Login from './components/Login.jsx';

function App() {

 

  return (
    <Router>
    <Navbar />
    <Routes> 
     
      <Route path='/' element= {< Tasklist />} />
      <Route path='/add' element= {<Addtask />} />
      <Route path='/Update/:id' element= {<Updatetask />} />
       <Route path='/signup' element= {<Signup />} />
       <Route path='/login' element= {<Login />} />
      

    </Routes>
    
    </Router>
  )
}

export default App;