import { useState } from "react"

const addNewBookHelper = () => {
    const intialstate = {
        bookname: "", 
        category: "",
        description: "",
        author: "",
        copies: "",
        status: "",
        price: "",
        image: "",

    }

    const [formData, setFormData] = useState(intialstate);
    const [errors, setErrors] = useState({});

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const validate = () => {

        const newErrors = {};

        if (formData.bookname.trim() === "") {
            newErrors.bookname = "Book Name is required";
        }

        if (formData.category.trim() === "") {
            newErrors.category = "category is required";
        }
        if (formData.description.trim() === "") {
            newErrors.description = "descripton is required";
        }
        if (formData.author.trim() === "") {
            newErrors.author = "author name is required";
        }
        if (formData.copies.trim() === "") {
            newErrors.copies = "how many copies";
        }
        if (formData.status.trim() === "") {
            newErrors.status = "Book Status is required";
        }
        if (formData.price.trim() === "") {
            newErrors.price = "price is required";
        }
        if (formData.image.trim() === "") {
            newErrors.image = "Image is required";
        }

    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;





    const handleSubmit = async (e) => {
        e.preveDefault();
        const isValidate = validate();
        if (isValidate) {


            setFormData(initialState);
            if (response.status === 201) {


            }

        } else {
            alert("empty")
        }
    }
};

export default addNewBookHelper;
