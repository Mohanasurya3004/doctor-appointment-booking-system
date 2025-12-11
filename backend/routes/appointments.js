const express = require('express');
const db = require('../db');
const router = express.Router();

// create patient (simple)
async function ensurePatient(client, name, email, phone) {
  const r = await client.query('SELECT * FROM patients WHERE email=$1', [email]);
  if (r.rows.length) return r.rows[0];
  const ins = await client.query('INSERT INTO patients(name,email,phone) VALUES($1,$2,$3) RETURNING *', [name,email,phone]);
  return ins.rows[0];
}

// Book appointment (transaction + SELECT FOR UPDATE to prevent overbooking)
router.post('/', async (req,res)=>{
  const { slot_id, patient } = req.body;
  const client = await db.getClient();
  try {
    await client.query('BEGIN');
    // lock slot row
    const slotRes = await client.query('SELECT id, capacity FROM slots WHERE id=$1 FOR UPDATE', [slot_id]);
    if (slotRes.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Slot not found' });
    }
    const slot = slotRes.rows[0];
    const confirmedRes = await client.query("SELECT COUNT(*) as cnt FROM appointments WHERE slot_id=$1 AND status='CONFIRMED'", [slot_id]);
    const confirmed = parseInt(confirmedRes.rows[0].cnt,10);
    if (confirmed >= slot.capacity) {
      await client.query('ROLLBACK');
      return res.status(409).json({ error: 'Slot full' });
    }
    // ensure patient
    const p = await ensurePatient(client, patient.name, patient.email, patient.phone);
    // insert appointment as CONFIRMED directly
    const ap = await client.query(
      "INSERT INTO appointments(slot_id, patient_id, status, created_at) VALUES($1,$2,'CONFIRMED', now()) RETURNING *",
      [slot_id, p.id]
    );
    await client.query('COMMIT');
    res.json(ap.rows[0]);
  } catch (e) {
    await client.query('ROLLBACK');
    console.error(e);
    res.status(500).json({ error: e.message });
  } finally {
    client.release();
  }
});

// list appointments
router.get('/', async (req,res)=>{
  const q = await db.query(
    `SELECT a.*, p.name as patient_name, d.name as doctor_name, s.start_time, s.end_time
     FROM appointments a
     JOIN patients p ON p.id = a.patient_id
     JOIN slots s ON s.id = a.slot_id
     JOIN doctors d ON d.id = s.doctor_id
     ORDER BY a.created_at DESC`
  );
  res.json(q.rows);
});

module.exports = router;
