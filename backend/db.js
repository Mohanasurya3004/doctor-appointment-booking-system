const { Pool } = require('pg');
const url = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/doctor_booking';
const pool = new Pool({ connectionString: url });

module.exports = {
  query: (text, params) => pool.query(text, params),
  getClient: () => pool.connect()
};
