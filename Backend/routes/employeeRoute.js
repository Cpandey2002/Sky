const express = require("express");
const router = express.Router();
const db = require("../config/db");


// ================= Add Employee =================

router.post("/", (req, res) => {

  const {
    full_name,
    email,
    employee_code,
    company_code,
    password,
    department,
    dob,
    phone,
    address,
    join_date,
    shift_time,
    salary,
    aadhaar,
    pan,
    gender,
    role,
    work_from_home
  } = req.body;


  const sql = `
    INSERT INTO employees
    (
      full_name,
      email,
      employee_code,
      company_code,
      password,
      department,
      dob,
      phone,
      address,
      join_date,
      shift_time,
      salary,
      aadhaar,
      pan,
      gender,
      role,
      work_from_home
    )
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `;


  db.query(
    sql,
    [
      full_name,
      email,
      employee_code,
      company_code,
      password,
      department,
      dob,
      phone,
      address,
      join_date,
      shift_time,
      salary,
      aadhaar,
      pan,
      gender,
      role,
      work_from_home
    ],
    (err, result) => {

      if(err){
        console.log(err);
        return res.status(500).json({
          message:"Database Error"
        });
      }


      res.json({
        success:true,
        message:"Employee Added Successfully"
      });

    }
  );

});




// ================= Get All Employees =================

router.get("/", (req,res)=>{

  db.query(
    "SELECT * FROM employees ORDER BY id DESC",
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }


      res.json(result);

    }
  );

});




// ================= Get Single Employee =================

router.get("/:id",(req,res)=>{

  const {id}=req.params;


  db.query(
    "SELECT * FROM employees WHERE id=?",
    [id],
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }


      if(result.length===0){
        return res.status(404).json({
          message:"Employee Not Found"
        });
      }


      res.json(result[0]);

    }
  );


});




// ================= Update Employee =================

router.put("/:id",(req,res)=>{

  const {id}=req.params;


  const {
    full_name,
    email,
    employee_code,
    company_code,
    password,
    department,
    dob,
    phone,
    address,
    join_date,
    shift_time,
    salary,
    aadhaar,
    pan,
    gender,
    role,
    work_from_home
  } = req.body;



  const sql = `
  UPDATE employees SET

  full_name=?,
  email=?,
  employee_code=?,
  company_code=?,
  password=?,
  department=?,
  dob=?,
  phone=?,
  address=?,
  join_date=?,
  shift_time=?,
  salary=?,
  aadhaar=?,
  pan=?,
  gender=?,
  role=?,
  work_from_home=?

  WHERE id=?
  `;



  db.query(
    sql,
    [
      full_name,
      email,
      employee_code,
      company_code,
      password,
      department,
      dob,
      phone,
      address,
      join_date,
      shift_time,
      salary,
      aadhaar,
      pan,
      gender,
      role,
      work_from_home,
      id
    ],
    (err,result)=>{


      if(err){
        return res.status(500).json(err);
      }


      res.json({
        success:true,
        message:"Employee Updated Successfully"
      });


    }
  );


});




// ================= Delete Employee =================

router.delete("/:id",(req,res)=>{

  const {id}=req.params;


  db.query(
    "DELETE FROM employees WHERE id=?",
    [id],
    (err,result)=>{


      if(err){
        return res.status(500).json(err);
      }


      res.json({
        success:true,
        message:"Employee Deleted Successfully"
      });


    }
  );


});



module.exports = router;