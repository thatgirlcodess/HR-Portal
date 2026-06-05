function EmployeeCard({ employee }) {
  return (
    <div className="card">
      <h3>{employee.name}</h3>

      <p>
        <strong>Email:</strong> {employee.email}
      </p>

      <p>
        <strong>Department:</strong> {employee.department}
      </p>

      <p>
        <strong>Position:</strong> {employee.position}
      </p>
    </div>
  );
}

export default EmployeeCard;