import { useEffect, useState } from "react"
import EmployeeForm from "../component/EmployeeForm"
import type { Employee } from "../types/Employee"
import { addEmployees, getEmployees } from "../api/employeeApi";

function AddEmployeePgae(){

    const[employee, setEmployee] = useState<Employee[]>([]);
    

    useEffect(() => {
        const loadEmployee = async () => {
          const data = await getEmployees();
          console.log(data);
          setEmployee(data);
        };
        loadEmployee();
      }, []);
    
      
    const handleSave= async(emp:Employee)=>{

         const newId =
    employee.length > 0
      ? Math.max(...employee.map(e => e.id)) + 1
      : 1;
         console.log(employee.length);
        const newEmployee:Employee={
            ...emp,
            id:newId,
            
        }
         const addedEmployee = await addEmployees(newEmployee);
        setEmployee([...employee,addedEmployee])
       alert(`Employee ${newEmployee.name} added`)
    }
    return(
        <div>
           <EmployeeForm
           handleSave={handleSave}/>
        </div>
    )
}
export default  AddEmployeePgae