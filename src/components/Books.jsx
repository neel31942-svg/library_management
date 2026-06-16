import axios from "axios";
import { useEffect, useState } from "react";
import { BsExclamationCircleFill, BsThreeDots } from "react-icons/bs";
import { FaBookOpen, FaCheckCircle, FaClock } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import { GoPencil } from "react-icons/go";
import { Link } from "react-router-dom";


    const Books = () => {
  const [books, setbooks] = useState([]); // niche ki api k liye he kewal 1 usestate ban ra hai
  // console.log(books)

  useEffect(() => {
    async function fetchApi() {
      const { books } = await  axios.get(
        "http://localhost:9000/book/get-all-books", //      ye path hume server is running wale url se milaor fer /student rout.js
      );
      setbooks(books.getAllbooks);
    }
    fetchApi();
  }, []);

  console.log(books);

  const [searchVal, setSearchVal] = useState("");
  const [filterValue, setFilterValue] = useState(books);
  const handleSearch = (e) => {
    setSearchVal(e.target.value);
  };
  useEffect(() => {
    const filterebooks = books.filter((item) => {
      return (
        item.name.toLowerCase().includes(searchVal.toLowerCase()) ||
        item.email.toLowerCase().includes(searchVal.toLowerCase())
      );
    });
    setFilterValue(filterebooks);
    console.log("first");
  }, [searchVal, books]);
    // const data = [
    //     {
    //         img_url: "https://cdn.penguin.co.in/wp-content/uploads/2023/12/9781612681139-1-scaled.jpg",
    //         bookdetails: "Rich Dad Poor Dad",
    //         category: "finance",
    //         author: "Robet kioski",
    //         isbn: "978-0-7432-7356-9",
    //         status: "reserved",
    //         copies: '3/5 Available'
    //     },
    //     {
    //         img_url: "https://cdn.penguin.co.in/wp-content/uploads/2023/12/9781612681139-1-scaled.jpg",
    //         bookdetails: "The Great Gatsby",
    //         category: "Fictio",
    //         author: "f.scortt fitzgerald ",
    //         isbn: "978-0-7132-7656-9",
    //         status: "issued",
    //         copies: '4/5 Available'
    //     },
    //     {

    //         img_url: "https://cdn.penguin.co.in/wp-content/uploads/2023/12/9781612681139-1-scaled.jpg",
    //         bookdetails: "Atomic Habbits",
    //         category: "Self-help",
    //         author: "james clear",
    //         isbn: "978-0-7832-7336-9",
    //         status: "overdue",
    //         copies: '3/5 Available'
    //     },
    //     {
    //         img_url: "https://cdn.penguin.co.in/wp-content/uploads/2023/12/9781612681139-1-scaled.jpg",
    //         bookdetails: "Clean code",
    //         category: "Programming",
    //         author: "Robert C.Martin",
    //         isbn: "978-0-7632-7386-9",
    //         status: "issued",
    //         copies: '1/2 Available'
    //     },
    //     {
    //         img_url: "https://cdn.penguin.co.in/wp-content/uploads/2023/12/9781612681139-1-scaled.jpg",
    //         bookdetails: "The Alchemist",
    //         category: "Fiction",
    //         author: "Paulo coelho",
    //         isbn: "978-0-7432-7356-9",
    //         status: "Available",
    //         copies: '4/5 Available'
    //     },
    //     {
    //         img_url: "https://cdn.penguin.co.in/wp-content/uploads/2023/12/9781612681139-1-scaled.jpg",
    //         bookdetails: "Sapiens",
    //         category: "History",
    //         author: "yuval Noah Harari",
    //         isbn: "978-0-7432-7356-9",
    //         status: "Available",
    //         copies: '2/5 Available'
    //     },

    // ];

    return (
        <>
            <div className="container-fluid">
                <div className="row align-items-center">
                    <div className="col-6">
                        <h1 className="m-0">BOOKS</h1>
                        <p className="m-0">Manage your Library collection,Using my Software</p>
                    </div>
                    <div className="col-6 text-end">
                        <Link to={"/addnewbook"} >
                        <button className="btn btn-success btn-sm px-3"> Add New Books</button>
                        </Link>
                    </div>
                </div>
                {/* new row for the cards */}
                <div className="row mt-4">
                    <div className="col-lg-3">
                        <div className="card p-2">
                            <div className="row align-items-center">
                                <div className="col-4">
                                    <span className="fs-1"><FaBookOpen /></span>
                                </div>
                                <div className="col">
                                    <p className="m-0">Total Book</p>
                                    <h5 className="m-0">1234</h5>
                                    <p className="text-success m-0">12% up this month</p>
                                </div>

                            </div>

                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="card p-2">
                            <div className="row align-items-center">
                                <div className="col-4">
                                    <span className="fs-1"><FaCheckCircle /></span>
                                </div>
                                <div className="col">
                                    <p className="m-0">Available</p>
                                    <h5 className="m-0">745</h5>
                                    <p className="text-success m-0">59.6% of total</p>
                                </div>

                            </div>

                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="card p-2">
                            <div className="row align-items-center">
                                <div className="col-4">
                                    <span className="fs-1"><FaClock /></span>
                                </div>
                                <div className="col">
                                    <p className="m-0">Issued</p>
                                    <h5 className="m-0">478</h5>
                                    <p className="text-success m-0">38.2% of Total</p>
                                </div>

                            </div>

                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div className="card p-2">
                            <div className="row align-items-center">
                                <div className="col-4">
                                    <span className="fs-1"><BsExclamationCircleFill /></span>
                                </div>
                                <div className="col">
                                    <p className="m-0">Overdue</p>
                                    <h5 className="m-0">27</h5>
                                    <p className="text-success m-0">Needs Attention</p>
                                </div>

                            </div>

                        </div>
                    </div>


                </div>
                {/* new row for table */}
                <div className="row mt-4 mb-0">
                    <div className="col-lg-9">
                        <div className="card">
                            <div className="row">
                                <div className="col">
                                    <div className="input-group mb-3">
                                        <span className="input-group-text" id="basic-addon1">@</span>
                                        <input type="text" className="form-control" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />

                                    </div>
                                </div>
                                <div className="col">
                                    <select className="form-select">
                                        <option value="">category</option>
                                        <option value="">one</option>
                                        <option value="">Two</option>
                                    </select>
                                </div>
                                <div className="col">
                                    <select className="form-select">
                                        <option value="">Author</option>
                                        <option value="">one</option>
                                        <option value="">Two</option>
                                    </select>
                                </div>
                                <div className="col">
                                    <select className="form-select">
                                        <option value="">Availablity</option>
                                        <option value="">one</option>
                                        <option value="">Two</option>
                                    </select>
                                </div>
                                <div className="col">
                                    <select className="form-select">
                                        <option value="">Filter</option>
                                        <option value="">one</option>
                                        <option value="">Two</option>
                                    </select>

                                </div>
                            </div>
                            <div className="row mt-0 g-0">
                                <div className="col px-1">
                                    <div className="card pe-0 ">
                                        <table className="table table-hover mb-0 ">
                                            <thead>
                                                <tr>
                                                    <th className="col"></th>
                                                    <th className="col">BOOKS DETAILS </th>
                                                    <th className="col">CATEGORY</th>
                                                    <th className="col">AUTHOR</th>
                                                    <th className="col">ISBN</th>
                                                    <th className="col">STATUS</th>
                                                    <th className="col ">COPIES</th>
                                                    <th className="col ">ACTION</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {books.map((item, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <img src={item.img_url} alt="Book" height={40} />
                                                        </td>
                                                        <td>{item.bookdetails}</td>
                                                        <td>{item.category}</td>
                                                        <td>{item.author}</td>
                                                        <td>{item.isbn}</td>
                                                        <td>{item.status}</td>
                                                        <td>{item.copies}</td>
                                                        <td>
                                                            <button className="btn btn-primary me-1">
                                                                <FiEye />
                                                            </button>
                                                            <button className="btn btn-primary">
                                                                <BsThreeDots />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3    ">
                        <div className="card p-2">
                            <h5>Book Details </h5>
                            <img className="p-3" src="https://cdn.penguin.co.in/wp-content/uploads/2023/12/9781612681139-1-scaled.jpg" alt="RICH DAD POOR DAD "height={100} width={80}/>
                            <h6 className="p-2">RICH DAD POOR DAD</h6>
                            <p className="p-2">Personal finance classic that challenges the myth that you need to earn a high income i to become rich.</p>
                            <table className="">
                                <thead>

                                <tr>
                                    <td>Author :</td>
                                    <td>Robert T.kiyosaki</td>
                                </tr>
                                <tr>
                                    <td>Category :</td>
                                    <td>Finance</td>
                                </tr>
                                <tr>
                                    <td>ISBN :</td>
                                    <td>978-0-7432-7356-9</td>
                                </tr>
                                <tr>
                                    <td>Publisher :</td>
                                    <td>Warner Books</td>
                                </tr>
                                <tr>
                                    <td>Published :</td>
                                    <td>April 8,2000</td>
                                </tr>
                                <tr>
                                    <td>Total Copies :</td>
                                    <td>5</td>
                                </tr>
                                <tr>

                                    <td>Available :</td>
                                    <td className="text-success">3 Copies</td>
                                </tr>
                                <tr>
                                    <td>Status :</td>
                                    <td className="text-success">Available</td>
                                </tr>
                                </thead>
                            </table>
                            <button className="bg-primary mt-2"><GoPencil/>Edit Book</button>
                            <button className="mt-2"> + Add copy</button>
                        </div>
                    </div>

                </div>
                {/* new row for table */}

            </div>
        </>
    )
}
export default Books;