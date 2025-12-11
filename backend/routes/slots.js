const express = require('express');
const db = require('../db');
const router = express.Router();

// create slot
router.post('/', async (req,res)=>{
  const { doctor_id, start_time, end_time, capacity } = req.body;
  const q = await db.query(
    'INSERT INTO slots(doctor_id,start_time,end_time,capacity) VALUES($1,$2,$3,$4) RETURNING *',
    [doctor_id, start_time, end_time, capacity || 1]
  );
  res.json(q.rows[0]);
});

// list slots for a doctor with availability
router.get('/doctor/:id', async (req,res)=>{
  const doctorId = req.params.id;
  const q = await db.query(
    `SELECT s.*, COALESCE(counts.confirmed,0) as confirmed
     FROM slots s
     LEFT JOIN (
       SELECT slot_id, COUNT(*) FILTER (WHERE status='CONFIRMED') as confirmed
       FROM appointments GROUP BY slot_id
     ) counts ON counts.slot_id = s.id
     WHERE s.doctor_id = $1
     ORDER BY s.start_time`, [doctorId]
  );
  res.json(q.rows);
});

module.exports = router;
