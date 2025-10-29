import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function View(){

   const [validation, Setvalidation] =useState({});
   const {employeeid} = useParams();
    useEffect(()=>{
          fetch("http://localhost:5002/Employee/" + employeeid)
          .then((res)=>res.json())
          .then((data)=>Setvalidation(data))
          .catch((err)=>console.log(err.message))
    },[]);

   return(
    <>
     <div className="container">
       <h1>Employee Details</h1>
        {
          validation && <div>
               <p><strong>ID : </strong>{validation.id}</p>
             <p><strong>NAME : </strong>{validation.name}</p>
             <p><strong>WORKED-DAYS : </strong>{validation.daysWorked}</p>
             <p><strong>BASIC-SALARY : </strong>{validation.grossSalary}</p>
             <p><strong>EPF-AMT : </strong>{validation.epf}</p>
             <p><strong>ESI-AMT : </strong>{validation.esi}</p>
             <p><strong>NET-SALARY : </strong>{validation.netSalary}</p>
         </div>
        }<br/>
       
        <Link to={"/employeetable"} className="btn btn-danger">Back</Link>
     </div>
       
    </>
   )
}