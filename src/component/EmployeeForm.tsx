import React, { useEffect, useState } from "react";
import type { Employee } from "../types/Employee";


interface props{
  handleSave:(emp:Employee)=>void,
  editData?:Employee,
  
}

function EmployeeForm({handleSave,editData}:props) {
  const emptyEmployee: Employee = {
    id: 0,
    name: "",
    email: "",
    department: "",
    salary :"" as unknown as number
  };

  const [employee, setEmployee] = useState<Employee>(emptyEmployee);


  useEffect(()=>{
    if(editData){
      setEmployee(editData)
    }
  },[editData])
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    // e.preventDefault();
    // console.log(employee);
    handleSave(employee);

    setEmployee(emptyEmployee)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8">

        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Employee Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            maxLength={50}
            value={employee.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={employee.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            name="department"
            placeholder="Enter Your Department"
            maxLength={50}
            value={employee.department}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            
            name="salary"
            placeholder="Enter Your Salary"
            value={employee.salary}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            
            className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition duration-300"
          >
          {editData?"Update Employee":"Add Employee"}

          </button>

        </form>
      </div>

    </div>
  );
}

export default EmployeeForm;