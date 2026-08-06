import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash2, FiRefreshCw, FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ReusableTable from "../../Reuse/ReusableTable";
import Swal from "sweetalert2";
import Header from "../../Reuse/Header";


const Details = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const getEmployees = () => {
    fetch("http://localhost:5000/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.log(err));
  };

 const deleteEmployee = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You want to delete this employee?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel",
  });

  if (result.isConfirmed) {
    fetch(`http://localhost:5000/api/employees/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Employee deleted successfully.",
          timer: 1500,
          showConfirmButton: false,
        });

        getEmployees();
      })
      .catch((err) => {
        console.log(err);

        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete employee.",
        });
      });
  }
};

  useEffect(() => {
    getEmployees();
  }, []);

  const filteredEmployees = employees.filter((emp) =>
    emp.full_name.toLowerCase().includes(search.toLowerCase()) ||
    emp.employee_code.toLowerCase().includes(search.toLowerCase()) ||
    emp.department.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: "id", label: "ID" },
    { key: "full_name", label: "Full Name" },
    { key: "email", label: "Email" },
    { key: "employee_code", label: "Employee Code" },
    { key: "company_code", label: "Company Code" },
    { key: "department", label: "Department" },
    { key: "dob", label: "DOB",
      render: (value) => new Date(value).toLocaleDateString("en-GB"),
     },
    { key: "phone", label: "Phone" },
    { key: "address", label: "Address" },
    { key: "join_date", label: "Join Date",
     render: (value) => new Date(value).toLocaleDateString("en-GB"),
     },
    { key: "shift_time", label: "Shift Time" },
    {
      key: "salary",
      label: "Salary",
      render: (value) => `₹ ${value}`,
    },
    { key: "aadhaar", label: "Aadhaar" },
    { key: "pan", label: "PAN" },
    { key: "gender", label: "Gender" },
    { key: "role", label: "Role" },
    { key: "work_from_home", label: "WFH" },
  ];

  return (
   <div className="bg-white rounded-2xl border border-gray-200 shadow-md h-full flex flex-col">
      {/* Header */}
  <div className="flex justify-between items-center px-6 py-5 border-b border-gray-200">
        <h2 className="text-2xl font-bold">Employee Details</h2>

        <div className="flex items-center gap-3">

          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />

            <input
              type="text"
              placeholder="Search Employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>


      {/* Reusable Table */}
      <ReusableTable
        columns={columns}
        data={filteredEmployees}
        renderActions={(emp) => (
          <div className="flex justify-center gap-2">
            <button
              onClick={() => navigate(`/dashboard/update/${emp.id}`)}
              className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
            >
              <FiEdit />
            </button>

            <button
              onClick={() => deleteEmployee(emp.id)}
              className="bg-red-600 text-white p-2 rounded hover:bg-red-700"
            >
              <FiTrash2 />
            </button>
          </div>
        )}
      />
    </div>
  );
};

export default Details;