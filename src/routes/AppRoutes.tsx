import { Route, Routes } from "react-router-dom"
import HomePage from "../pages/HomePage";
import AddEmployeePgae from "../pages/AddEmployeePage";
import EmployeeListPage from "../pages/EmployeeListPage";

function AppRoutes(){
    return(
        <>
        <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/add" element={<AddEmployeePgae/>}/>
            <Route path="/employee" element={<EmployeeListPage/>}/>

            </Routes></>
    )
}
export default AppRoutes;

