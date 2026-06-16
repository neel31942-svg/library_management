import { Link } from "react-router-dom";

function Navbar({ num }) {
    return (
        <>
            <div className="nav">
                <div className="logo">
                    <img src="https://tse1.mm.bing.net/th/id/OIP.SZtZhCfXEELYGPvKWWc2IQHaHa?pid=Api&P=0&h=180" alt="" height={50} />
                </div>
                <ul className="menus">
                    <li>
                        <Link to={'/'}>Home</Link>
                    </li>
                    <li>About </li> 
                    <li>
                        <Link to={'/sign-up'}>Sign Up</Link>
                    </li>
                    <li>
                        <Link to={"/counter"}>Counter</Link>
                    </li>
                </ul>

                <ul>
                    <li><button type="button" class="btn btn-primary position-relative">
                        Inbox
                        <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                            {num}
                            <span class="visually-hidden">unread messages</span>
                        </span>
                    </button></li>
                </ul>
            </div>
        </>
    )
};

export default Navbar;