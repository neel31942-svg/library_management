import axios from "axios";
import { useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { CiEdit } from "react-icons/ci";
import { FaEye } from "react-icons/fa6";
import { FcFilledFilter } from "react-icons/fc";
import { MdDelete } from "react-icons/md";
import { PiExportBold } from "react-icons/pi";
import { Link } from "react-router-dom";

function Students() {
    const [selectedData, setSelectedData] = useFormState("");
    console.log(selectedData);
    const handleSelectedItem = (id) => {
        setSelectedData(id);
    };
    const handleDeleteData = async () => {
        const { data } = await axios.delete(
            `http://localhost:9000/student/delete-student/${selectedData}`,
        );
        console.log(data);
        if (data.success === true) {
            alert(data.message);
        }
    };
    const data = [
        {
            id: "S101",
            name: "alice johnson",
            email: "alice.johnson@gmail.com",
            course: "computer science",
            year: "3rd year",

        },
        {
            id: "S102",
            name: "Brian Smith",
            email: "brian.smith@gmail.com",
            course: "MBA",
            year: "3rd year",

        },
        {
            id: "S103",
            name: "Jessica brown",
            email: "jessica.browm@gmail.com",
            course: "computer science",
            year: "4th year",

        },
        {
            id: "S104",
            name: "David lee",
            email: "david.lee@gmail.com",
            course: "Bsc",
            year: "1st year",

        },
        {
            id: "S105",
            name: "Emily clark",
            email: "emily.clark@gmail.com",
            course: "baechelor of arts",
            year: "2nd year",

        },
        {
            id: "S106",
            name: "Micheal Wilson",
            email: "micheal.wilson@gmail.com",
            course: "computer science",
            year: "2nd year",

        }


    ];

    const [searchval, SetSearchVal] = useState("");
    const [filterValue, SetFilterValue] = useState(data);
    const handleSearch = (e) => {
        console.log(e.target.value);

        SetSearchVal(e.target.value);

    }
    useEffect(() => {
        const filteredValue = filterValue.filter((item) => {
            return item.name.toLowerCase().includes(searchval.toLowerCase());
        });
        SetFilterValue(filteredValue);

    }, [searchval]);


    return (

        <>
            <div className="container-fluid mt-5  bg-primary p-5">
                <h3>STUDENTS</h3>
                <div className="row mt-3">
                    <div className="col">
                        <Link to="/add-student">  <button className="btn btn-outline-warning w-100">+Add Students</button></Link>
                    </div>

                    <div className="col text-warning">
                        <button className="btn btn-outline-warning w-100"> <FcFilledFilter />Filter</button>
                    </div>
                    <div className="col">
                        <button className="btn btn-outline-warning w-100"><PiExportBold />Export</button>
                    </div>
                </div>



                <div className="row mt-3">
                    <div className="">
                        <input onChange={handleSearch} value={searchval} type="search"
                            className="form-control" placeholder="search by name" />




                        <div className="row mt-3">
                            <div className="col-12">
                                <div className="card">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>Id</th>
                                                <th> ID-Name</th>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Courses</th>
                                                <th>Actions</th>

                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                filterValue.length > 0 ?
                                                    (
                                                        filterValue.map((item, index) => (
                                                            <tr key={index}>
                                                                <td>{index + 1}</td>
                                                                <td>{item.id}</td>
                                                                <td>{item.name}</td>
                                                                <td>{item.email}</td>
                                                                <td>{item.course}</td>
                                                                <td>{item.year}</td>
                                                                <td>{item.actions}</td>



                                                                <td>
                                                                    <Link to={`/student/edit/${item.id}`}>
                                                                        <button className="btn btn-primary"> <CiEdit />Edit</button>
                                                                    </Link>



                                                                    <button className="btn btn-danger" data-bs-toggle="modal" data-bs-target="#exampleModal">  <MdDelete /> Delete</button>

                                                                    <button className="btn btn-success"> <FaEye /> view</button>

                                                                </td>





                                                            </tr>

                                                        ))
                                                    )
                                                    :
                                                    (
                                                        <tr>
                                                            <td colSpan="7">
                                                                <h4 className="text-danger text-center bg-light">Sorry no record Found ! </h4>

                                                            </td>

                                                        </tr>
                                                    )
                                            }

                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >



            <div>
                {/* Delete data model start */}
      <div
        class="modal fade"
        id="exampleModal"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h1 class="modal-title fs-5" id="exampleModalLabel">
                Modal title
              </h1>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div class="modal-body">
              Are you sure to{" "}
              <span className="text-danger">Delete this Record</span>
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                class="btn btn-danger"
                onClick={handleDeleteData}
              >
                Confirm & Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Delete data model End */}
            </div>



 








        

</>
    )
}


export default Students;