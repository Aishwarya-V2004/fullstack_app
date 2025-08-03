import React, { useEffect, useState } from 'react';
import { listEmployees, deleteEmployee } from '../Services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  // Fetch all employees
  const fetchEmployees = () => {
    listEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error('Error fetching employees:', error);
      });
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Navigate to add employee page
  const addNewEmployee = () => {
    navigate('/add-employee');
  };

  // Navigate to update employee page with id
  const updateEmployee = (id) => {
    navigate(`/update-employee/${id}`);
  };

  // Delete employee with confirmation
  const deleteEmployeeById = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      deleteEmployee(id)
        .then(() => {
          fetchEmployees(); // Refresh list after delete
        })
        .catch((error) => {
          console.error('Error deleting employee:', error);
        });
    }
  };

  return (
    <div className='container mt-4'>
      <h2 className='text-center mb-4'>Employee List</h2>
      <button className='btn btn-primary mb-3' onClick={addNewEmployee}>
        Add Employee
      </button>

      <table className='table table-striped table-bordered text-center'>
        <thead className='table-dark'>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th style={{ minWidth: '160px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan='5'>No employees found.</td>
            </tr>
          ) : (
            employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.email}</td>
                <td>
                  <div className="d-flex justify-content-center">
                    {/* Update and Delete buttons side-by-side */}
                    <button
                      className="btn btn-info me-2"
                      onClick={() => updateEmployee(employee.id)}
                    >
                      Update
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => deleteEmployeeById(employee.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployeeComponent;
