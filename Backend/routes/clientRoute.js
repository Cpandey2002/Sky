const express = require("express");
const router = express.Router();

const db = require("../config/db");


// Save Client Data
router.post("/", (req, res) => {

    const data = req.body;

    const sql = `
    INSERT INTO clients
    (
      regDate,
      category,
      memberId,
      clientName,
      address,
      mobile,
      fromDate,
      duration,
      toDate,
      dob,
      email,
      sessions,
      amount,
      discount,
      finalAmount,
      description
    )
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
    `;


    const values = [
      data.regDate,
      data.category,
      data.memberId,
      data.clientName,
      data.address,
      data.mobile,
      data.fromDate,
      data.duration,
      data.toDate,
      data.dob,
      data.email,
      data.sessions,
      data.amount,
      data.discount,
      data.finalAmount,
      data.description
    ];


    db.query(sql, values, (err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:"Client Added Successfully",
            id: result.insertId
        });

    });

});


// Get Client Data
router.get("/", (req,res)=>{

    const sql = "SELECT * FROM clients ORDER BY id DESC";

    db.query(sql,(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


module.exports = router;