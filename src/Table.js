import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Table(){

   const [employeeList, setEmployeeList] = useState([]); 
   const navigate = useNavigate("");

   const EmployeeView =(id)=>{
             navigate("/viewEmployee/" + id);
             console.log(EmployeeView);
             
   }
   const EmployeeUpdate = (id)=>{
          navigate("/editEmployee/"+ id);
          console.log(EmployeeUpdate);
     
   }
   const EmployeeDelete =(id)=>{
              
    if(window.confirm("Are you sure, you want to delete this user")){
        fetch("http://localhost:5002/Employee/" + id,{
          method: 'DELETE'
        })
        .then((res)=>{
            window.location.reload();
        })
        .catch((err)=>console.log(err.message))

    }
   } 

    
  useEffect(() => {
    fetch("http://localhost:5002/Employee")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched data:", data);
        setEmployeeList(data);
      })
      .catch((err) => console.log(err.message));
  }, []);
   return(
    <>
     <div className="container">
         <h1>Employee Details</h1>
     <Link to={"/createEmployee"} className="btn btn-primary">Add New Employee</Link><br/><br/><br/>
     <div>
        <table className="table-container">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>NO_OF_WORKED_DAYS</th>
                    <th>BASIC_SALARY</th>
                    <th>NET_SALARY</th>
                    <th>ACTION</th>
                </tr>
            </thead>
            <tbody>
                {
                    employeeList&&employeeList.map((item)=>(
                    <tr key={item.id} > 
                    <td>{item.id }</td>
                    <td>{item.name}</td>
                    <td>{item.daysWorked}</td>
                    <td>{item.grossSalary}</td>
                    <td>{item.netSalary}</td>
                    <td> 
                        <div className="button-group">
                            <button onClick={()=>EmployeeView(item.id)} className="btn btn-info">View</button>
                            <button onClick={()=>EmployeeUpdate(item.id)}  className="btn btn-save">Edit</button>
                             <button onClick={()=>EmployeeDelete(item.id)} className="btn btn-danger">Delete</button>
                        </div>
                       
                    </td>
                   
                </tr>
                    ))
                    
                }
                   
                
                
            </tbody>
        </table>
     </div>

     </div>
    </>
   );
};