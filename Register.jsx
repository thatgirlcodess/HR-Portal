import { useState } from "react";

function Register() {
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    position: "",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Employee Registered:", employee);

    alert("Employee Registered Successfully!");
  };

  return (
    <div>
      <h2>Employee Registration</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>First Name:</label>
          <br />
          <input
            type="text"
            name="firstName"
            value={employee.firstName}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Last Name:</label>
          <br />
          <input
            type="text"
            name="lastName"
            value={employee.lastName}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Email:</label>
          <br />
          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Phone:</label>
          <br />
          <input
            type="text"
            name="phone"
            value={employee.phone}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Department:</label>
          <br />
          <input
            type="text"
            name="department"
            value={employee.department}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Position:</label>
          <br />
          <input
            type="text"
            name="position"
            value={employee.position}
            onChange={handleChange}
          />
        </div>

        <br />

        <button type="submit">
          Register Employee
        </button>
      </form>
    </div>
  );
}

export default Register;