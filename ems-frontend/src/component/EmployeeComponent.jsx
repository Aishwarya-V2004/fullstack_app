import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createEmployee, getEmployee, updateEmployee } from '../Services/EmployeeService';

const EmployeeComponent = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getEmployee(id)
        .then((response) => {
          setFirstName(response.data.firstName);
          setLastName(response.data.lastName);
          setEmail(response.data.email);
        })
        .catch((error) => {
          console.error('Error fetching employee:', error);
        });
    }
  }, [id]);

  const saveOrUpdateEmployee = (e) => {
    e.preventDefault();
    const employee = { firstName, lastName, email };

    if (id) {
      updateEmployee(id, employee)
        .then(() => navigate('/employees'))
        .catch((error) => console.error('Error updating employee:', error));
    } else {
      createEmployee(employee)
        .then(() => navigate('/employees'))
        .catch((error) => console.error('Error creating employee:', error));
    }
  };

  return (
    <div className='container mt-4'>
      <div className='row'>
        <div className='card col-md-6 offset-md-3'>
          <h2 className='text-center my-3'>{id ? 'Update Employee' : 'Add Employee'}</h2>
          <div className='card-body'>
            <form onSubmit={saveOrUpdateEmployee}>
              <div className='mb-3'>
                <label className='form-label'>First Name</label>
                <input
                  type='text'
                  className='form-control'
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className='mb-3'>
                <label className='form-label'>Last Name</label>
                <input
                  type='text'
                  className='form-control'
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
              <div className='mb-3'>
                <label className='form-label'>Email</label>
                <input
                  type='email'
                  className='form-control'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button className='btn btn-success w-100' type='submit'>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
