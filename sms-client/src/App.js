import 'bootstrap/dist/css/bootstrap.min.css';  
import 'bootstrap/dist/js/bootstrap.bundle.min.js';  

import './App.css';
import StudentsView from './component/student/StudentsView';
import Home from "./Home";
import NavBar from './component/common/NavBar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AddStudent from './component/student/AddStudent';
import EditStudent from './component/student/EditStudent';
import StudentProfile from './component/student/StudentProfile';

function App() {
  return (
    <div className="container mt-5">
      <Router>
        <NavBar />
        <Routes>
          <Route exact path="/" element={<Home />}>

          </Route>
          <Route exact path="/view-students" element={<StudentsView />}>

          </Route>
          <Route exact path="/add-students" element={<AddStudent />}>

          </Route>
          <Route exact path="/edit-student/:id" element={<EditStudent />}>

          </Route>
          <Route exact path="/student-profile/:id" element={<StudentProfile />}>

          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
