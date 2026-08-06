import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../../Reuse/InputField";
import DateField from "../../Reuse/DateField";
import SelectField from "../../Reuse/SelectField";
import TextArea from "../../Reuse/TextArea";
import Button from "../../Reuse/Button";
import Swal from "sweetalert2";



const Registration = () => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    full_name: "",
    email: "",
    employee_code: "",
    company_code: "",
    password: "",
    department: "",
    dob: "",
    phone: "",
    address: "",
    join_date: "",
    shift_time: "",
    salary: "",
    aadhaar: "",
    pan: "",
    gender: "Male",
    role: "Employee",
    work_from_home: "No",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/api/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(employee),
    });

    const data = await response.json();

    if (response.ok) {
      await Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Employee Registered Successfully",
        confirmButtonColor: "#2563eb",
      });

      setEmployee({
        full_name: "",
        email: "",
        employee_code: "",
        company_code: "",
        password: "",
        department: "",
        dob: "",
        phone: "",
        address: "",
        join_date: "",
        shift_time: "",
        salary: "",
        aadhaar: "",
        pan: "",
        gender: "Male",
        role: "Employee",
        work_from_home: "No",
      });

      navigate("/dashboard/details");
    } else {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: data.message || "Registration Failed",
        confirmButtonColor: "#dc2626",
      });
    }
  } catch (error) {
    console.error(error);

    Swal.fire({
      icon: "error",
      title: "Server Error",
      text: "Something went wrong. Please try again.",
      confirmButtonColor: "#dc2626",
    });
  }
};

  const handleReset = () => {
    setEmployee({
      full_name: "",
      email: "",
      employee_code: "",
      company_code: "",
      password: "",
      department: "",
      dob: "",
      phone: "",
      address: "",
      join_date: "",
      shift_time: "",
      salary: "",
      aadhaar: "",
      pan: "",
      gender: "Male",
      role: "Employee",
      work_from_home: "No",
    });
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 self-start">
      <h2 className="text-2xl font-bold mb-6">
        Employee Registration
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
                <InputField
          label="Full Name"
          name="full_name"
          value={employee.full_name}
          onChange={handleChange}
        />

        <InputField
          label="Email"
          name="email"
          type="email"
          value={employee.email}
          onChange={handleChange}
        />

        <InputField
          label="Employee Code"
          name="employee_code"
          value={employee.employee_code}
          onChange={handleChange}
        />

        <InputField
          label="Company Code"
          name="company_code"
          value={employee.company_code}
          onChange={handleChange}
        />

        <InputField
          label="Password"
          name="password"
          type="password"
          value={employee.password}
          onChange={handleChange}
        />

        <InputField
          label="Department"
          name="department"
          value={employee.department}
          onChange={handleChange}
        />

        <DateField
          label="Date of Birth"
          name="dob"
          value={employee.dob}
          onChange={handleChange}
        />

        <InputField
          label="Phone Number"
          name="phone"
          value={employee.phone}
          onChange={handleChange}
        />

        <DateField
          label="Join Date"
          name="join_date"
          value={employee.join_date}
          onChange={handleChange}
        />

        <InputField
          label="Shift Time"
          name="shift_time"
          value={employee.shift_time}
          onChange={handleChange}
        />

        <InputField
          label="Salary"
          name="salary"
          value={employee.salary}
          onChange={handleChange}
        />

        <InputField
          label="Aadhaar Number"
          name="aadhaar"
          value={employee.aadhaar}
          onChange={handleChange}
        />

        <InputField
          label="PAN Number"
          name="pan"
          value={employee.pan}
          onChange={handleChange}
        />

       <SelectField
  label="Gender"
  name="gender"
  value={employee.gender}
  onChange={handleChange}
  options={[
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
    { value: "Other", label: "Other" },
  ]}
/>
<SelectField
  label="Role"
  name="role"
  value={employee.role}
  onChange={handleChange}
  options={[
    { value: "Employee", label: "Employee" },
    { value: "Admin", label: "Admin" },
  ]}
/>

       <SelectField
  label="Work From Home"
  name="work_from_home"
  value={employee.work_from_home}
  onChange={handleChange}
  options={[
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" },
  ]}
/>

        <div className="md:col-span-1 lg:col-span-2 ">
          <TextArea
            label="Address"
            name="address"
            value={employee.address}
            onChange={handleChange}
          />
        </div>

        <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-4 mt-4">
          <Button
            text="Submit "
            type="submit"
          />

          <Button
            text="Reset"
            type="button"
            onClick={handleReset}
          />
        </div>

      </form>
    </div>
  );
};

export default Registration;