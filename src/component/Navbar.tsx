import { useState } from "react"
import { Link, useLocation } from "react-router-dom"

function Navbar() {

  const [open,setOpen] = useState(false)
  const location = useLocation()

  const navLink = (path:string) =>
    location.pathname === path
      ? "text-blue-500 font-semibold"
      : "text-gray-700 hover:text-blue-500"

  return (

    <nav className="bg-white shadow-md">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-16">

         
          <h1 className="text-xl font-bold text-blue-600">
            Employee Manager
          </h1>

        
          <div className="hidden md:flex space-x-6">

            <Link to="/" className={navLink("/")}>
              Home
            </Link>

            <Link to="/add" className={navLink("/add")}>
              Add Employee
            </Link>

            <Link to="/employee" className={navLink("/employee")}>
              Employee List
            </Link>

          </div>

          
          <button
            className="md:hidden"
            onClick={()=>setOpen(!open)}
          >
            ☰
          </button>

        </div>

      </div>

   

      {open && (

        <div className="md:hidden px-6 pb-4 space-y-3">

          <Link to="/" className="block">
            Home
          </Link>

          <Link to="/add" className="block">
            Add Employee
          </Link>

          <Link to="/employee" className="block">
            Employee List
          </Link>

        </div>

      )}

    </nav>

  )

}

export default Navbar