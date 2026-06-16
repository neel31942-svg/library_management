import axios from "axios";
import { useState } from "react";
import getApiConfig from "../../services/common/getConfig";

const addStudentHelper = () => {
    const initialState = {
        //ye wo values hai jo frontend k login k section hai
        name: "",
        email: "",
        age: "",
        gender: "",
        applyFor: "",
        fatherName: "",
        motherName: "",
        cardNo: "",
        contect: "",
        seatNo: "",

    };

    const [formData, setFormData] = useState(initialState);
    const [errors, setErrors] = useState({});

    const [show, setShow] = useState(false);
    const handleShow = () => {
        setShow(!show);
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData, //... ye spred operater  =  packed value ko ek alag karta hai
            [e.target.name]: e.target.value,
        });
    };

    // validation for registration form(condition for submit button)
    const validate = () => {
        let newErrors = {};

        if (formData.name.trim() === "") {
            newErrors.name = "Name is Required";
        }
        if (formData.email.trim() === "") {
            newErrors.email = "Email is required";
        }
        if (formData.age.trim() === "") {
            newErrors.age = "age is required";
        }
        if (formData.gender.trim() === "") {
            newErrors.gender = "Gender is required";
        }
        if (formData.applyFor.trim() === "") {
            newErrors.applyFor = "Apply is required";
        }
        if (formData.fatherName.trim() === "") {
            newErrors.fatherName = "fatherName is required";
        }
        if (formData.motherName.trim() === "") {
            newErrors.motherName = "motherName is required";
        }
        if (formData.cardNo.trim() === "") {
            newErrors.cardNo = "cardNo is required";
        }
        if (formData.contect.trim() === "") {
            newErrors.contect = "contect is required";
        }
        if (formData.seatNo.trim() === "") {
            newErrors.seatNo = "seatNo is required";
        }
        console.log(newErrors)
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const isValidate = validate();
        console.log(isValidate)
        if (isValidate) {
            // api calling
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/student/add-student`,
                formData,
                getApiConfig()
            );
            setFormData(initialState);
            if (response.status === 201) {
                // redic=rect to login page
            }
        }
    };
    return {
        formData,
        errors,
        show,
        handleShow,
        handleSubmit,
        handleInputChange,
    };
};
export default addStudentHelper;