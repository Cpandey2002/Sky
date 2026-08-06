import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import InputField from "../../Reuse/InputField";
import DateField from "../../Reuse/DateField";
import SelectField from "../../Reuse/SelectField";
import TextArea from "../../Reuse/TextArea";
import Button from "../../Reuse/Button";
import Swal from "sweetalert2";


const UpdateEmployee = () => {

  const { id } = useParams();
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


  // Get Employee Data
  useEffect(() => {

    fetch(`http://localhost:5000/api/employees/${id}`)
      .then(res => res.json())
      .then(data => {
  setEmployee({
    ...data,
    dob: data.dob ? data.dob.split("T")[0] : "",
    join_date: data.join_date ? data.join_date.split("T")[0] : "",
  });
})
      .catch(err => console.log(err));

  }, [id]);

  const handleChange = (e) => {

    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });

  };

  const handleUpdate = async (e) => {

    e.preventDefault();


    try {

      const response = await fetch(
        `http://localhost:5000/api/employees/${id}`,
        {
          method:"PUT",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(employee)
        }
      );
      if(response.ok){
Swal.fire({
  icon: "success",
  title: "Success!",
  text: "Employee Updated Successfully",
  confirmButtonColor: "#2563eb",
}).then(() => {
  navigate("/dashboard/details");
});

      }
    } catch(error){

      console.log(error);

    }

  };
  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        Update Employee
      </h2>


      <form
        onSubmit={handleUpdate}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto max-h-[75vh] pr-2"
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
            {value:"Male",label:"Male"},
            {value:"Female",label:"Female"},
            {value:"Other",label:"Other"},
          ]}
        />



        <SelectField
          label="Role"
          name="role"
          value={employee.role}
          onChange={handleChange}
          options={[
            {value:"Employee",label:"Employee"},
            {value:"Admin",label:"Admin"},
          ]}
        />



        <SelectField
          label="Work From Home"
          name="work_from_home"
          value={employee.work_from_home}
          onChange={handleChange}
          options={[
            {value:"Yes",label:"Yes"},
            {value:"No",label:"No"},
          ]}
        />



        <div className="lg:col-span-1">

          <TextArea
            label="Address"
            name="address"
            value={employee.address}
            onChange={handleChange}
          />

        </div>



        <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-4 mt-4">

          <Button
            text="Update Employee"
            type="submit"
          />


          <Button
            text="Cancel"
            type="button"
            onClick={()=>navigate("/dashboard/details")}
          />

        </div>


      </form>

    </div>

  );
};


export default UpdateEmployee;