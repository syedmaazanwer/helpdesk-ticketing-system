const { poolPromise, sql } = require('../db')
const bcrypt = require('bcryptjs')

async function createUser({ first_name, last_name, email, password, role = 0 }) {
  const pool = await poolPromise
  const hashed = await bcrypt.hash(password, 10)
  const req = pool.request()
  req.input('first_name', sql.NVarChar(100), first_name || null)
  req.input('last_name', sql.NVarChar(100), last_name || null)
  req.input('email', sql.NVarChar(150), email)
  req.input('password', sql.NVarChar(255), hashed)
  req.input('role', sql.Int, role)
  const q = `INSERT INTO Users (first_name,last_name,email,password,role) OUTPUT INSERTED.* VALUES (@first_name,@last_name,@email,@password,@role)`
  const result = await req.query(q)
  return result.recordset[0]
}

async function getByEmail(email) {
  const pool = await poolPromise
  const result = await pool.request().input('email', sql.NVarChar(150), email).query('SELECT * FROM Users WHERE email = @email')
  return result.recordset[0]
}

module.exports = { createUser, getByEmail }
