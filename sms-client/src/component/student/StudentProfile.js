import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const StudentProfile = () => {
	const { id } = useParams();

	const [student, setStudent] = useState({
		firstName: "",
		lastName: "",
		email: "",
		department: "",
	});

	useEffect(() => {
		loadStudent();
	}, []);

	const loadStudent = async () => {
		const result = await axios.get(
			`http://localhost:9192/students/student/${id}`
		);
		setStudent(result.data.data);
	};

	return (
		<section className="shadow" style={{ backgroundColor: "whitesmoke" }}>
			<div className="container py-5">
				<div className="row g-4 d-flex align-items-stretch">
					{/* Left Profile Image & Name */}
					<div className="col-lg-3 d-flex">
						<div className="card w-100 h-100">
							<div className="card-body text-center">
								<img
									src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava3.webp"
									alt="avatar"
									className="rounded-circle img-fluid"
									style={{ width: 150 }}
								/>
								<h5 className="my-3">
									{`${student.firstName} ${student.lastName}`}
								</h5>
								<div className="d-flex justify-content-center mb-2">
									<button type="button" className="btn btn-outline-primary">
										Call
									</button>
									<button type="button" className="btn btn-outline-warning ms-2">
										Message
									</button>
								</div>
							</div>
						</div>
					</div>

					{/* Right Profile Details */}
					<div className="col-lg-9 d-flex">
						<div className="card w-100 h-100">
							<div className="card-body">
								{/* First Name */}
								<div className="row mb-3">
									<div className="col-sm-3 fw-bold">First Name</div>
									<div className="col-sm-9 text-muted">{student.firstName}</div>
								</div>

								{/* Last Name */}
								<div className="row mb-3">
									<div className="col-sm-3 fw-bold">Last Name</div>
									<div className="col-sm-9 text-muted">{student.lastName}</div>
								</div>

								{/* Email */}
								<div className="row mb-3">
									<div className="col-sm-3 fw-bold">Email</div>
									<div className="col-sm-9 text-muted">{student.email}</div>
								</div>

								{/* Department */}
								<div className="row mb-3">
									<div className="col-sm-3 fw-bold">Department</div>
									<div className="col-sm-9 text-muted">{student.department}</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default StudentProfile;
