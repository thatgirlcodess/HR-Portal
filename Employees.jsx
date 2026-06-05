import employees from "../data/employees.json";
import EmployeeCard from "../components/EmployeeCard";

function Employees() {
  return (
    <div>
      <h2>Employee Management</h2>

      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
        />
      ))}
    </div>
  );
}

export default Employees;