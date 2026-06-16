
import { FaSackDollar } from "react-icons/fa6";
import { FcFilledFilter } from "react-icons/fc";
import { FiEye } from "react-icons/fi";
import { IoWarning } from "react-icons/io5";
import { PiCurrencyDollarFill, PiExportBold } from "react-icons/pi";
import { TbClockDollar } from "react-icons/tb";
import { MdDelete } from "react-icons/md";

function Fee() {
    const student = [
        {
            img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdyWs7VpPt6zaRPQbPP8AcE0cYh8tB4lDb3g&s",
            name: "Emily jhonson",
            rollNo: 101,
            totalFee: "$200",
            paid: "$150",
            pending: "$50",
            dueDate: "2024-05-01",
            status: "paid",

        },
        {
            img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdyWs7VpPt6zaRPQbPP8AcE0cYh8tB4lDb3g&s",
            name: "Michael Smith",
            rollNo: 102,
            totalFee: "$200",
            paid: "$200",
            pending: "$0",
            dueDate: "2024-05-01",
            status: "paid",

        },
        {
            img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdyWs7VpPt6zaRPQbPP8AcE0cYh8tB4lDb3g&s",
            name: "Sarah Williams",
            rollNo: 103,
            totalFee: "$200",
            paid: "$100",
            pending: "$100",
            dueDate: "2024-05-01",
            status: "paid",

        },
        {
            img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdyWs7VpPt6zaRPQbPP8AcE0cYh8tB4lDb3g&s",
            name: "John Davis",
            rollNo: 104,
            totalFee: "$250",
            paid: "$250",
            pending: "pending",
            dueDate: "2024-05-01",
            status: "paid",

        },
        {
            img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdyWs7VpPt6zaRPQbPP8AcE0cYh8tB4lDb3g&s",
            name: "Jessica Brown",
            rollNo: 105,
            totalFee: "$250",
            paid: "$180",
            pending: "overdue",
            dueDate: "2024-04-15",
            status: "paid",

        },
        {
            img_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdyWs7VpPt6zaRPQbPP8AcE0cYh8tB4lDb3g&s",
            name: "David Wilson",
            rollNo: 106,
            totalFee: "$250",
            paid: "$120",
            pending: "$overdue",
            dueDate: "2024-04-10",
            status: "overdue",

        }
        
    ];
    return (

        <>
            <div className="container">
                <h3 className="mt-3 ">Fee Collection</h3>
                <div className="row mt-3">
                    <div className="col">
                        <button className="btn btn-outline-warning w-100">+Add Fee Record</button>
                    </div>
                    <div className="col">
                        <form class="d-flex w-100" role="search">
                            <input class="form-control" type="search" placeholder="Search by student,name,roll number" aria-label="Search" />
                            <button class="btn btn-outline-success" type="submit">Search</button>
                        </form>

                    </div>
                    <div className="col text-warning">
                        <button className="btn btn-outline-warning w-100"> <FcFilledFilter />Filter</button>
                    </div>
                    <div className="col">
                        <button className="btn btn-outline-warning w-100"><PiExportBold />Export</button>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-lg-3">
                        <div className="card">
                            <div className="row">
                                <div className="col-lg-4 align-content-center p-3">
                                    <span className="fs-1"> <FaSackDollar /></span>
                                </div>
                                <div className="col-lg-8 p-3">
                                    <h6>Total Collected</h6>
                                    <h4>$12,450</h4>
                                    <p className="text-success">Total Payments </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="card">
                            <div className="row">
                                <div className="col-lg-4 align-content-center p-3">
                                    <span className="fs-1"><PiCurrencyDollarFill /></span>
                                </div>
                                <div className="col-lg-8 p-3">
                                    <h6>Paid Fees</h6>
                                    <h4>$8,750</h4>
                                    <p className="text-success">Amount paid</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="card">
                            <div className="row">
                                <div className="col-lg-4  align-content-center p-3">
                                    <span className="fs-1"><TbClockDollar /></span>
                                </div>
                                <div className="col-lg-8 p-3">
                                    <h6>Pending Fees</h6>
                                    <h4>$3,700</h4>
                                    <p className="text-danger">amount Pending </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 ">
                        <div className="card">
                            <div className="row">
                                <div className="col-lg-4  align-content-center p-3">
                                    <span className="fs-1"><IoWarning /></span>
                                </div>
                                <div className="col-lg-8 p-3">
                                    <h6>Overdue Fee</h6>
                                    <h4>$1,200</h4>
                                    <p className="text-danger">Overdue Amount </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* row for student data */}
                <div className="row mt-3 card">
                    <h6>STUDENT FEE RECORDS</h6>
                    <div className="card">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Students</th>
                                    <th>Roll No.</th>
                                    <th>Total fee</th>
                                    <th>Paid</th>
                                    <th>Pending</th>
                                    <th>Due Date</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {student.map((item, index) => (
                                    <tr key={index}>
                                        <td> <img src={item.img_url} alt="book" height={30} /></td>
                                        <td>{item.name}</td>
                                        <td>{item.rollNo}</td>
                                        <td>{item.totalFee}</td>
                                        <td>{item.paid}</td>
                                        <td>{item.pending}</td>
                                        <td>{item.dueDate}</td>
                                        <td>{item.status}</td>
                                        <td>
                                            <button className="btn btn-primary me-1">
                                                <FiEye />view
                                            </button>
                                            <button className="btn btn-primary">
                                                <MdDelete />delete
                                            </button>
                                        </td>

                                    </tr>


                                ))}
                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        </>

    )
}
export default Fee;