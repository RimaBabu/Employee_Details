import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Create() {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [daysWorked, setDaysWorked] = useState('');
  const [perDaySalary, setPerDaySalary] = useState('');
  const [employeeList, setEmployeeList] = useState([]);
  const [epf, setEpf] = useState('');
  const [esi, setEsi] = useState('');
  const [netSalary, setNetSalary] = useState('');
  const [grossSalary, setGrossSalary] = useState('');
  const navigate = useNavigate();

  const handleAdd = (e) => {
    e.preventDefault();

    if (!id.trim() || !name.trim() || !daysWorked.trim() || !perDaySalary.trim()) {
      alert("Please fill in all fields before adding.");
      return;
    }

    const calculatedGross = parseInt(daysWorked) * parseFloat(perDaySalary);
    const newEntry = {
      id,
      name,
      daysWorked,
      perDaySalary,
      grossSalary: calculatedGross.toFixed(2),
    };

    setEmployeeList([...employeeList, newEntry]);

    // Clear inputs
    setId('');
    setName('');
    setDaysWorked('');
    setPerDaySalary('');
  };

  const renderTextAreaData = () => {
    if (employeeList.length === 0) 
    return "";
    let output = "";
    output +=
      "Employee ID".padEnd(20) +
      "Name".padEnd(20) +
      "Days Worked".padEnd(20) +
      "Per Day Salary".padEnd(25) +
      "Gross Salary".padEnd(20) + "\n";

    output += "-".repeat(100) + "\n";

    employeeList.forEach(emp => {
      output +=
        emp.id.toString().padEnd(20) +
        emp.name.padEnd(20) +
        emp.daysWorked.toString().padEnd(20) +
        emp.perDaySalary.toString().padEnd(25) +
        emp.grossSalary.toString().padEnd(20) + "\n";
    });

    return output;
  };

  const handleNext = (e) => {
    e.preventDefault();

    if (employeeList.length === 0) {
      alert("Please add at least one employee.");
      return;
    }

    const lastEmployee = employeeList[employeeList.length - 1];
    const gross = parseFloat(lastEmployee.grossSalary);

    const epfAmount = gross * 0.10;
    const esiAmount = gross * 0.05;
    const net = gross - epfAmount - esiAmount;

    setGrossSalary(gross.toFixed(2));
    setEpf(epfAmount.toFixed(2));
    setEsi(esiAmount.toFixed(2));
    setNetSalary(net.toFixed(2));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!netSalary) {
      alert("Please calculate salary before submitting.");
      return;
    }

    const lastEmployee = employeeList[employeeList.length - 1];

    const employeeData = {
      id: lastEmployee.id,
      name: lastEmployee.name,
      daysWorked: lastEmployee.daysWorked,
      grossSalary: grossSalary,
      epf: epf,
      esi: esi,
      netSalary: netSalary
    };

    fetch("http://localhost:5002/Employee", {
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employeeData)
    })
      .then(() => {
        alert("Your data is successfully stored");
        navigate("/employeetable");
      })
      .catch((err) => console.log(err.message));
  };

  return (
    <div className="new-container">
      <h1 className="create-head" style={{ fontFamily: "cursive" }}>New Employee Entry</h1>
      <hr />
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="employeeId">Employee Id</label>
          <input value={id} onChange={(e) => setId(e.target.value)} type="text" id="employeeId" />
        </div>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} type="text" id="name" />
        </div>

        <div className="form-group">
          <label htmlFor="workedDays">No_Of_Days_Worked</label>
          <input value={daysWorked} onChange={(e) => setDaysWorked(e.target.value)} type="number" id="workedDays" />
        </div>

        <div className="form-group">
          <label htmlFor="wages">Per_Day_Salary</label>
          <input value={perDaySalary} onChange={(e) => setPerDaySalary(e.target.value)} type="number" id="wages" />
        </div>

        <button className="btn add-list" onClick={handleAdd}>Add to list</button>
        <br /><br />

        <div className="entry-box">
          <div className="entry-header" style={{ fontWeight: "bold", backgroundColor: "black", color: "white", padding: "5px" }}>Entry Data</div>
          <textarea
            value={renderTextAreaData()}
            className="entry-textarea"
            rows="10"
            cols="100"
            readOnly
            style={{ fontFamily: "monospace", whiteSpace: "pre" }}
          />
        </div>

        <br />
        <button onClick={handleNext} className="btn btn-next">Next</button>
        <br /><br />

        <div className="form-group">
          <label htmlFor="epf">EPF (10%)</label>
          <input type="text" id="epf" value={epf} readOnly />
        </div>

        <div className="form-group">
          <label htmlFor="esi">ESI (5%)</label>
          <input type="text" id="esi" value={esi} readOnly />
        </div>

        <div className="form-group">
          <label htmlFor="netSalary">NET-SALARY</label>
          <input type="text" id="netSalary" value={netSalary} readOnly />
        </div>
        
        <div style={{marginLeft:"100px"}}>
            <button type="submit" className="btn btn-save">Submit</button>
            <Link className="btn btn-danger" to={"/employeetable"}>Back</Link>
        </div>
      </form>
    </div>
  );
}
