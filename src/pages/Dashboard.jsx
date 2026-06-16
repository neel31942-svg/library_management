import { Link, Route, Routes } from "react-router-dom";
import SignUp from "../components/Sign-up";
import Home from "../components/Home";
import Students from "../components/Students";
import Fee from "../components/Fee";
import ContactUs from "../components/ContactUs";
import Books from "../components/Books";
import AddNewBook from "../components/Add-new-Book";
import AddStudent from "../components/add-student.jsx";
import EditStudent from "../components/EditStudent.jsx";

function Dashboard() {
    return (
        <>
            <div className="container-fluid">
                <div className="row g-0">
                    <div className="col-lg-2 left_sidebar p-0">
                        <ul className="list-group">
                            <li className="list-group-item">
                                <Link to={'/home'}>  <b>Dasboard</b></Link>

                            </li>
                            <li className="list-group-item">
                                <Link to={'/students'}><b>Students</b></Link>
                            </li>

                            <li className="list-group-item">
                                <Link to={'/fee'}><b>FEE</b></Link>
                            </li>

                            <li className="list-group-item">

                                <Link to={'/books'}> <b>Books</b></Link>
                            </li>


                            <li className="list-group-item">
                                <Link to={'/sign-up'}><b>new ragistration</b></Link>

                            </li>
                            <li className="list-group-item">

                                <Link to={'/contact-us'}> <b>Contact-us</b></Link>
                            </li>


                            <li className="list-group-item">
                                <Link to={'/add-student'}><b>Add Student</b></Link>
                            </li>




                        </ul>
                    </div>
                    <div className="col-lg-10 right_dashboard">

                        <Routes>
                            <Route path="/home" element={<Home />} />
                            <Route path="/students" element={<Students />} />
                            <Route path="/fee" element={<Fee />} />
                            <Route path='/sign-up' element={<SignUp />} />
                            <Route path='/contact-us' element={<ContactUs />} />
                            <Route path='/books' element={<Books />} />
                            <Route path='/addnewbook' element={<AddNewBook />} />
                            <Route path='/add-student' element={<AddStudent />} />
                            <Route path='/student/edit/:id' element={< EditStudent/>} />

                        </Routes>

                    </div>

                </div>
            </div>
        </>

    )
}
export default Dashboard; 