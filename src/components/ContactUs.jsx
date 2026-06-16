import { useState } from "react";
import contactUS from "../helper/auth/contactus-helper";
import contactUs from "../helper/auth/contactus-helper";

const ContactUs = () => {


    const { formData, show, handleShow, handleInputChange, handleSubmit, } = contactUs();



    // const [firstname, setFirstName] = useState("");
    // const [firstnameErr, setFirstNameErr] = useState("");
    // const [lastname, setLastName] = useState("");
    // const [lastnameErr, setLastNameErr] = useState("");
    // const [email, setEmail] = useState("");
    // const [emailErr, setEmailErr] = useState("");
    // const [contact, setContact] = useState("");
    // const [contactErr, setContactErr] = useState("");
    // const [aboutus, setAboutUs] = useState("");
    // const [aboutusErr, setAboutUsErr] = useState("");
    // const [isValid, setisValid] = useState(false);



    // const handleFirstName = (e) => {
    //     setFirstName(e.target.value);
    // }
    // const handleLastName = (e) => {
    //     setLastName(e.target.value);

    // }
    // const handleEmail = (e) => {
    //     setEmail(e.target.value);

    // }
    // const handleContact = (e) => {
    //     setContact(e.target.value);

    // }
    // const handleAboutUs = (e) => {
    //     setAboutUs(e.target.value);

    // }
    // const handleSubmit = (e) => {
    //     e.preventDefault();

    //     if (firstname === "") {
    //         setFirstNameErr("First name is Required.")
    //         setisValid(false);
    //     } else {
    //         setisValid(true);
    //     }

    //     if (lastname === "") {
    //         setLastNameErr("last name is Required.")
    //         setisValid(false);
    //     } else {
    //         setisValid(true);
    //     }

    //     if (email === "") {
    //         setEmailErr("email is Required.")
    //         setisValid(false);
    //     } else {
    //         setisValid(true);
    //     }

    //     if (contact === "") {
    //         setContactErr("contact is Required.")
    //         setisValid(false);
    //     } else {
    //         setisValid(true);
    //     }

    //     if (aboutus === "") {
    //         setAboutUsErr("about us is Required.")
    //         setisValid(false);
    //     } else {
    //         setisValid(true);
    //     }
    // }





    return (
        <>
            <div className="row justify-content-center mt-3">
                <div className="col-lg-5">
                    <div className="card p-3">
                        <form className="bg-success" onSubmit={handleSubmit}>
                            <div className="text-center">
                                <h1>Get in Touch</h1>
                            </div>
                            <div class="mb-3 p-2">
                                <label for="exampleFormControlInput1" className="form-label">username</label>
                                <input value={formData.firstName} onChange={handleInputChange} name="userName" className="form-control" id="exampleFormControlInput1" placeholder="Enter Your First Name:" />
                                {/* {firstnameErr &&
                                    <span className="text-danger">{firstnameErr}</span>
                                } */}

                            </div>

                            <div class="mb-3 p-2">
                                <label for="exampleFormControlInput1" className="form-label">Email Address</label>
                                <input type="email" value={formData.email} onChange={handleInputChange} name="email" className="form-control" id="exampleFormControlInput1" placeholder="Enter Your Email" />
                                {/* {emailErr &&
                                    <span className="text-danger">{emailErr}</span>
                                } */}

                            </div>
                            <div class="mb-3 p-2">
                                <label for="exampleFormControlInput1" className="form-label">contact number</label>
                                <input type="contact" value={formData.contact} onChange={handleInputChange} name="contact" className="form-control" id="exampleFormControlInput1" placeholder="Enter Your contact number" />
                                {/* {contactErr &&
                                    <span className="text-danger">{contactErr}</span>
                                } */}

                            </div>
                            <div class="mb-3 p-2">
                                <label for="exampleFormControlInput1" className="form-label">password</label>
                                <input type="password" value={formData.aboutUs} onChange={handleInputChange} name="password" className="form-control" id="exampleFormControlInput1" placeholder="write Down here" />
                                {/* {aboutusErr &&
                                    <span className="text-danger">{aboutusErr}</span>
                                } */}

                            </div>
                            <div className="mb-3 text-center p-3">
                                <button className="btn btn-primary btn-sm w-100 ">Submit </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
};


export default ContactUs;

