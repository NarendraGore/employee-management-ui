
import type { Employee } from "../types/Employee";

interface Props {
  employee: Employee[];
  onDelete: (emp:Employee) => void;
  onEdit:(emp:Employee)=>void;
}

function EmployeeTable({ employee, onDelete,onEdit }: Props) {
  return (
    <div className="mt-10 px-4">

      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl ">

        <h2 className="text-xl font-bold p-4 border-b bg-gray-50">
          Employee List
        </h2>

        <div className="overflow-x-auto max-h-[400px] ">
          <table className="min-w-full text-left">

            <thead className="bg-blue-500 text-white">
              <tr>
                <th className="py-3 px-4">Id</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Salary</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y">

              {employee.map((emp) => (
                <tr
                  key={emp.id}
                  className="hover:bg-gray-100 transition"
                >
                  <td className="py-3 px-4">{emp.id}</td>
                  <td className="py-3 px-4">{emp.name}</td>
                  <td className="py-3 px-4">{emp.email}</td>
                  <td className="py-3 px-4">{emp.department}</td>
                  <td className="py-3 px-4">₹{emp.salary}</td>

                  <td className="py-4 px-4 text-center ">
                    <button
                      onClick={() => onDelete(emp)}
                      className="bg-red-500 text-white px-4 py-1 mx-2 rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>

                    <button  
                    onClick={()=>onEdit(emp)}
                    className="bg-green-500 text-white px-4 py-1 rounded-lg hover:bg-green-600 transition">Edit</button>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default EmployeeTable;