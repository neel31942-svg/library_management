import axios from "axios";
import { useState } from "react";
import { Navigate } from "react-router-dom";

const contactUs = () => {
    const initialState = {
        name: "",
        email: "",
        contact: "",
        password: "",


    }

    const [formData, setFormData] = useState(initialState);
    const [error, setError] = useState(initialState);

    const [show, setShow] = useState(false);
    const handleShow = () => {
        setShow(!show);
    };
    const handleInputChange = (e) => {
        console.log(e);
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })

    }
    const handleSubmit = async (e) => {
        e.preveDefault();
        const isValidate = validate();
        if (isValidate) {

            /// API CALLING

            const response = await axios.post(`http://localhost:9000/auth/sign-in `, formData, {
                headers: {
                    'Content-Type': 'application/json'

                }

            });
            setFormData(initialState);
            if (response.status === 201) {
                //redirect to login page .

            }

        } else {
            alert("empty")
        } 
    }

    //validation part

    const validate = () => {
        let newErrors = {};

        if (formData.name.trim() === "") {
            newErrors.name = "Name is required";
        }
        if (formData.email.trim() === "") {
            newErrors.email = "Email is required"

        }
        else if (formData.password.length < 8) {
            newErrors.password = "password must have a 8 characters"
        }
        if (formData.password.trim() === "") {
            newErrors.password = "password is required"
        }
        if (formData.contact.trim() === "") {
            newErrors.contact = "contact is required"
        }
    }

    return {

        formData,
        show,
        error,
        handleShow,
        handleInputChange,
        handleSubmit,

    };

}
export default contactUs;