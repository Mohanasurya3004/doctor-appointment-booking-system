const express = require('express');
const db = require('../db');
const router = express.Router();

router.post('/', async (req,res)=>{
  const { name, specialization } = req.body;
  const result = await db.query('INSERT INTO doctors(name,specialization) VALUES($1,$2) RETURNING *', [name,specialization]);
  res.json(result.rows[0]);
});

router.get('/', async (req,res)=>{
  const q = await db.query('SELECT * FROM doctors ORDER BY id');
  res.json(q.rows);
});

module.exports = router;
