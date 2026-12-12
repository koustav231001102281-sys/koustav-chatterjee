import React, { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    empId: "",
    dept: "",
    gender: "",
    phone: "",
    localAddress: "",
    permanentAddress: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setEmployees(employees.map(emp =>
        emp.id === editingId ? { ...form, id: editingId } : emp
      ));
      setEditingId(null);
    } else {
      setEmployees([...employees, { ...form, id: Date.now() }]);
    }

    setForm({
      name: "",
      empId: "",
      dept: "",
      gender: "",
      phone: "",
      localAddress: "",
      permanentAddress: ""
    });
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const editEmployee = (emp) => {
    setForm({
      name: emp.name,
      empId: emp.empId,
      dept: emp.dept,
      gender: emp.gender,
      phone: emp.phone,
      localAddress: emp.localAddress,
      permanentAddress: emp.permanentAddress
    });
    setEditingId(emp.id);
  };

  const filteredEmployees = employees.filter(emp =>
    (emp.name.toLowerCase().includes(search.toLowerCase()) ||
     emp.empId.toLowerCase().includes(search.toLowerCase())) &&
    (department === "All" || emp.dept === department)
  );

  const departments = [
    "All",
    ...new Set(employees.map(emp => emp.dept))
  ];

  return (
    <div className="container">
      <h1>Employee Directory</h1>
      <p>Farm Employee Management System</p>

      <h2>Total Employees: {employees.length}</h2>

      <form onSubmit={handleSubmit}>
        <h2>{editingId !== null ? "Edit Employee" : "Add Employee"}</h2>

        <input name="name" placeholder="Employee Name"
          value={form.name} onChange={handleChange} required />

        <input name="empId" placeholder="Employee ID"
          value={form.empId} onChange={handleChange} required />

        <select name="dept" value={form.dept}
          onChange={handleChange} required>
          <option value="">Select Department</option>
          <option value="HR">HR</option>
          <option value="IT">IT</option>
          <option value="Finance">Finance</option>
          <option value="Farm">Farm</option>
          <option value="Marketing">Marketing</option>
        </select>

        <select name="gender" value={form.gender}
          onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input name="phone" placeholder="Phone Number"
          value={form.phone} onChange={handleChange} required />

        <input name="localAddress" placeholder="Local Address"
          value={form.localAddress} onChange={handleChange} required />

        <input name="permanentAddress" placeholder="Permanent Address"
          value={form.permanentAddress} onChange={handleChange} required />

        <button type="submit">
          {editingId !== null ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <div className="filters">
        <input
          placeholder="Search by Name or Employee ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={department}
          onChange={(e) => setDepartment(e.target.value)}>
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <h2>Employee List</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>ID</th>
              <th>Department</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Local Address</th>
              <th>Permanent Address</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.empId}</td>
                <td>{emp.dept}</td>
                <td>{emp.gender}</td>
                <td>{emp.phone}</td>
                <td>{emp.localAddress}</td>
                <td>{emp.permanentAddress}</td>
                <td>
                  <button onClick={() => editEmployee(emp)}>
                    Edit
                  </button>
                  <button className="delete"
                    onClick={() => deleteEmployee(emp.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredEmployees.length === 0 && (
              <tr>
                <td colSpan="8">No Employees Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;