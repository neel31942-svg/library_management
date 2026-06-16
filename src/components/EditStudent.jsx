import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import getConfig from "../services/common/getConfig";


const EditStudent = () => {
    const { id } = useParams();
    const [studentData, setStudentData] = useState({});

    useEffect(() => {
        async function getStudent() {
            const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/student/get-student/${id}`, getConfig());
            setStudentData(data.student);
            console.log(data);
            


        }
        getStudent();
    },[]);

    


    return (
        <>
        <div className="row justify-content-center">
            <div className="col-lg-12">
                <form>
                    <div className="card p-3">
                        <div className="row p-2">
                            <div className="col-lg-4">
                                <label className="form-label">STudent className</label>
                                <input type="text" className="form-control" value={studentData.name} />

                            </div>
                             <div className="col-lg-4">
                                <label className="form-label">STudent Email</label>
                                <input type="email" className="form-control" value={studentData.email} />

                            </div>

                        </div>

                    </div>


                </form>
            </div>

        </div>



        </>
    );
};

export default EditStudent;