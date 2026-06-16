import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";



const SignUp = () => {

   const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [emailErr, setEmailErr] = useState("");
    const [nameErr, setNameErr] = useState("");
    const [isValid, setisValid] = useState(false);
    const [show, setShow] = useState(false);
    const [password, setPassword] = useState("");
    const [passwordErr, setPasswordErr] = useState("");
    const navigate = useNavigate();

    const handleshow = () => {
        setShow(!show);
    }

    const handleName = (e) => {
        setName(e.target.value);

    }
    const handleEmail = (e) => {
        setEmail(e.target.value);
    }
    const handlePassword = (e) => {
        setPassword(e.target.value);
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (name === "") {
            setNameErr("UserName is Required.")
            setisValid(false);
        }
        else {
            setisValid(true);
        }

        if (email === "") {
            setEmailErr("Email is Required.")
        } else if (!email.includes("@")) {
            setEmailErr("Invalid Email Address")
            setisValid(false);

        } else {
            setisValid(true);
        }

        if (password === "") {
            setPasswordErr("Password is Required.")
            }else if (password.length<=8){
                setPasswordErr("Minimum 9 characters or numbers are Required.")
                setisValid(false);
            } else {
                setisValid(true);
            }

        console.log(isValid);

        if (isValid) {

            try {
                const data = {
                    name: name,
                    email: email,
                    password: password,
                }

                // API CALLING
                
                const user = await axios.post("http://localhost:9000/sign-up", data, {
                    headers: {
                        'Content-Type': 'application/json',
                        // 'Authorization': 'Bearer YOUR_TOKEN'
                    }
                });
                if (user.status === 201) {
                    alert("registered successfully!");
                    Navigate("/")
                    localStorage.setItem("user", JSON.stringify(user.data));
                }
                
                setName("");
                setEmail("");
                setPassword("");

            } catch (error) {
                console.log("Error", error);


            }
        } else { alert("wrong"); }
    }


    return (
        <>    
            <div className="row justify-content-center">
                <div className="col-lg-5">
                    <div className="card p-3">
                        <form onSubmit={handleSubmit}>
                            <div class="mb-3">
                                <label for="exampleFormControlInput1" className="form-label">Name</label>
                                <input value={name} onChange={handleName} className="form-control" id="exampleFormControlInput1" placeholder="Enter Your Name:" />
                                {nameErr &&
                                    <span className="text-danger">{nameErr}</span>
                                }
                            </div>
                            <div class="mb-3">
                                <label for="exampleFormControlInput1" className="form-label">Email Address</label>
                                <input type="email" value={email} onChange={handleEmail} className="form-control" id="exampleFormControlInput1" placeholder="Enter Your Email" />
                                {emailErr &&
                                    <span className="text-danger">{emailErr}</span>
                                }
                            </div>
                            <div class="input-group mb-3">

                                <label for="exampleFormControlInput1" className="form-label">Password</label>

                                <input type={show === true ? "text" : "password"} class="form-control" onChange={handlePassword} placeholder=" enter your password" aria-label="password" aria-describedby="basic-addon1" />
                                <span class="input-group-text" id="basic-addon1" onClick={handleshow}>
                                    {passwordErr &&
                                        <span className="text-danger">{passwordErr}</span>
                                    }
                                    {
                                        show === true ?
                                            <i className="bi bi-eye"></i>
                                            :
                                            <i className="bi bi-eye-slash"></i>
                                    }
                                </span>
                            </div>
                            <div className="mb-3 text-center">
                                <button className="btn btn-success btn-sm">Submit </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default SignUp;