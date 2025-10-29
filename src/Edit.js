import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Edit() {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [daysWorked, setDaysWorked] = useState('');
  const [perDaySalary, setPerDaySalary] = useState('');
  const [grossSalary, setGrossSalary] = useState('');
  const [epf, setEpf] = useState('');
  const [esi, setEsi] = useState('');
  const [netSalary, setNetSalary] = useState('');

  const navigate = useNavigate();
  const { employeeid } = useParams();

  useEffect(() => {
    fetch("http://localhost:5002/Employee/" + employeeid)
      .then((res) => res.json())
      .then((data) => {
        setId(data.id);
        setName(data.name);
        setDaysWorked(data.daysWorked);
        setPerDaySalary(data.perDaySalary || '');
        setGrossSalary(data.grossSalary);
        setNetSalary(data.netSalary);
      })
      .catch((err) => console.log(err.message));
  }, [employeeid]);

  const handleNext = (e) => {
    e.preventDefault();

    if (!daysWorked || !perDaySalary) {
      alert("Please enter days worked and per-day salary.");
      return;
    }

    const gross = parseFloat(daysWorked) * parseFloat(perDaySalary);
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
    
      const employeeData = {
      id,
      name,
      daysWorked,
      perDaySalary,
      grossSalary,
      netSalary
    };
    

    fetch("http://localhost:5002/Employee/" + employeeid, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employeeData)
    })
      .then(() => {
        alert("Your data is successfully updated");
        navigate("/employeetable");
      })
      .catch((err) => console.log(err.message));
   
  };

  return (
    <div className="new-container">
      <h1 className="create-head" style={{ fontFamily: "cursive" }}>Update Employee Detail</h1>
      <hr />
      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="employeeId">Employee Id</label>
          <input value={id} onChange={(e) => setId(e.target.value)} type="text" id="employeeId" readOnly />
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

        <button onClick={handleNext} className="btn btn-calculate">Calculate Salary</button>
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

        <div style={{ marginLeft: "100px" }}>
          <button type="submit" className="btn btn-save">Update</button>
          <Link className="btn btn-danger" to={"/employeetable"}>Back</Link>
        </div>
      </form>
    </div>
  );
}


