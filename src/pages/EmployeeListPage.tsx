import { useEffect, useState } from "react";
import EmployeeTable from "../component/EmployeeTable";
import type { Employee } from "../types/Employee";
import EmployeeForm from "../component/EmployeeForm";
import { deleteEmployee, getEmployees, updateEmplyees } from "../api/employeeApi";
import Loader from "../component/Loader";

function EmployeeListPage() {
  const [employee, setEmployee] = useState<Employee[]>([]);
  const [edit, setEdit] = useState<Employee | null>(null);
  const[loading , setLoading]=useState(false)

  useEffect(() => {
    const loadEmployee = async () => {
      try{
        setLoading(true)
         const data = await getEmployees();
      console.log(data);
      setTimeout(()=>{
        setLoading(false)
        setEmployee(data);},1000)
      }
      catch(error){
        setLoading(false)
        console.error(error)
      }
     
     
    };
    loadEmployee();
  }, []);

  const handleUpdate = async (updatedEmp: Employee) => {
    await updateEmplyees(updatedEmp);
    const updatedList = employee.map((emp) =>
      emp.id === updatedEmp.id ? updatedEmp : emp,
    );
    console.log(updatedList);

    setEmployee(updatedList);
    setEdit(null); // close form
    alert("Employee Details Updated Successfully");
  };

  const handleDelete = async(emp: Employee) => {
    if (!confirm(`Are you sure you want to delete this Employee:${emp.name}`)) {
      return;
    }
     
    const filtered = employee.filter((e) => e.id !== emp.id);
    await deleteEmployee(emp)
    setEmployee(filtered);
  };

   const sortedEmployees = [...employee].sort((a, b) => a.id - b.id);

   if(loading) return <Loader/>


 
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {edit ? (
        <EmployeeForm editData={edit} handleSave={handleUpdate} />
      ) : (
        <>
          <div className="max-w-6xl mx-auto mb-6 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-700">
              Employee Management
            </h1>

            <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
              Total: {employee.length}
            </span>
          </div>

          <div className="max-w-6xl mx-auto">
            {employee.length > 0 ? (
              <EmployeeTable
                employee={sortedEmployees}
                onDelete={handleDelete}
                onEdit={setEdit}
              />
            ) : (
              <div className="bg-white shadow-md rounded-xl p-10 text-center">
                <h2 className="text-xl font-semibold text-gray-600 mb-2">
                  No Employees Found
                </h2>

                <p className="text-gray-500">
                  Add employees to see them listed here.
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default EmployeeListPage;
