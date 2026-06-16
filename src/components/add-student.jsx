import React from "react";
import addStudentHelper from "../helper/student/add-student-helper";


const AddStudent = () => {
  // import kara jsx file se destructuring kar k
  const {
    formData,
    errors,
    show,
    handleShow,
    handleSubmit,
    handleInputChange,
  } = addStudentHelper();
  return (
    <div className="row">
      <div className="col-12 p-3">
        <div className="card p-3">
          <form
            className="row  row-1 g-5 px-2 bg-primary  onc"
            onSubmit={handleSubmit}
          >
            <h4 className="text-center">Student form</h4>
            <div className="col-md-5">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="enter name here "
                value={formData.name}
                onChange={handleInputChange}
                name="name"
              />
            </div>

            <div className="col-md-5">
              <label className="form-label">Email-id</label>
              <input
                type="text"
                placeholder="email is requird"
                className="form-control"
                value={formData.email}
                onChange={handleInputChange}
                name="email"
              />
            </div>

            <div className="col-md-5">
              <label className="form-label">Age</label>
              <input
                type="date"
                className="form-control"
                placeholder="age is requaird"
                value={formData.age}
                onChange={handleInputChange}
                name="age"
              />
            </div>
            <div className="col-md-5">
              <label className="form-label">Gender</label>
              <select
                class="form-select"
                aria-label="Default select example"
                value={formData.gender}
                onChange={handleInputChange}
                name="gender"
              >
                <option selected>--Select--</option>
                <option value="1">Male</option>
                <option value="2">Female</option>
                <option value="3">Others</option>
              </select>
            </div>

            <div className="col-md-5">
              <label className="form-label">ApplyFor</label>
              <input
                type="text"
                className="form-control"
                placeholder="aply for is requird "
                value={formData.applyFor}
                onChange={handleInputChange}
                name="applyFor"
              />
            </div>
            <div className="col-md-5">
              <label className="form-label">Father Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="father name si requird"
                value={formData.fatherName}
                onChange={handleInputChange}
                name="fatherName"
              />
            </div>
            <div className="col-md-5">
              <label className="form-label">Mother Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="mother name is requird"
                value={formData.motherName}
                onChange={handleInputChange}
                name="motherName"
                motherName
              />
            </div>
            <div className="col-md-5">
              <label className="form-lebel"> Qualification </label>
              <select
                name="category"
                className="form-select"
                value={formData.qualification}
                onChange={handleInputChange}
                name="Qualification"
              >
                --select--
                <option value="self devlopment">Qulification</option>
                <option value="self devlopment">12th pass</option>
                <option value=" self devlopment">Graduation</option>
                <option value=" self devlopment">Master</option>
              </select>
            </div>
            <div className="col-md-5">
              <label className="form-label">Libary card number</label>
              <input
                type="text"
                className="form-control"
                value={formData.cardVal}
                onChange={handleInputChange}
                name="cardNo"
              />
            </div>
            <div className="col-md-5">
              <label className="form-label">CONTACT</label>
              <input
                type="text"
                className="form-control"
                value={formData.contect}
                onChange={handleInputChange}
                name="contect"
              />
            </div>
            <div className="col-md-5">
              <label className="form-label">Approved Seat Number</label>
              <input
                type="text"
                className="form-control"
                value={formData.seatNo}
                onChange={handleInputChange}
                name="seatNo"
              />
            </div>
            <button type="submit" className="btn btn-success">proceed to confirm</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddStudent;