const { poolPromise, sql } = require('../db')

async function getAll() {
  const pool = await poolPromise
  const result = await pool.request().query('SELECT * FROM Tickets ORDER BY created_at DESC')
  return result.recordset
}

async function getById(id) {
  const pool = await poolPromise
  const result = await pool.request().input('id', sql.Int, id).query('SELECT * FROM Tickets WHERE id = @id')
  return result.recordset[0]
}

async function create(ticket) {
  const pool = await poolPromise
  const req = pool.request()
  req.input('ticket_number', sql.NVarChar(30), ticket.ticket_number)
  req.input('title', sql.NVarChar(150), ticket.title)
  req.input('description', sql.NVarChar(sql.MAX), ticket.description || null)
  req.input('user_name', sql.NVarChar(100), ticket.user_name || null)
  req.input('user_email', sql.NVarChar(150), ticket.user_email || null)
  req.input('department', sql.NVarChar(100), ticket.department || null)
  req.input('category', sql.NVarChar(80), ticket.category || null)
  req.input('priority', sql.NVarChar(50), ticket.priority || 'Normal')
  req.input('status', sql.NVarChar(50), ticket.status || 'Open')
  req.input('assigned_to', sql.NVarChar(100), ticket.assigned_to || null)
  req.input('created_date', sql.Date, ticket.created_date ? new Date(ticket.created_date) : new Date())
  req.input('sla_due_date', sql.Date, ticket.sla_due_date ? new Date(ticket.sla_due_date) : null)
  req.input('resolved_date', sql.Date, ticket.resolved_date ? new Date(ticket.resolved_date) : null)
  req.input('resolution_notes', sql.NVarChar(sql.MAX), ticket.resolution_notes || null)
  req.input('img', sql.NVarChar(255), ticket.img || null)

  const q = `INSERT INTO Tickets (ticket_number,title,description,user_name,user_email,department,category,priority,status,assigned_to,created_date,sla_due_date,resolved_date,resolution_notes,img)
    OUTPUT INSERTED.* VALUES (@ticket_number,@title,@description,@user_name,@user_email,@department,@category,@priority,@status,@assigned_to,@created_date,@sla_due_date,@resolved_date,@resolution_notes,@img)`

  const result = await req.query(q)
  return result.recordset[0]
}

async function update(id, fields) {
  const pool = await poolPromise
  const allowed = ['ticket_number','title','description','user_name','user_email','department','category','priority','status','assigned_to','created_date','sla_due_date','resolved_date','resolution_notes','img']
  const set = []
  const req = pool.request()
  req.input('id', sql.Int, id)
  for (const f of allowed) {
    if (fields[f] !== undefined) {
      set.push(`${f} = @${f}`)
      if (f.endsWith('_date')) req.input(f, sql.Date, fields[f] ? new Date(fields[f]) : null)
      else if (f === 'description' || f === 'resolution_notes') req.input(f, sql.NVarChar(sql.MAX), fields[f])
      else req.input(f, sql.NVarChar(150), fields[f])
    }
  }
  if (set.length === 0) return null
  const q = `UPDATE Tickets SET ${set.join(', ')} OUTPUT INSERTED.* WHERE id = @id`
  const result = await req.query(q)
  return result.recordset[0]
}

async function remove(id) {
  const pool = await poolPromise
  const result = await pool.request().input('id', sql.Int, id).query('DELETE FROM Tickets OUTPUT DELETED.* WHERE id = @id')
  return result.recordset[0]
}

module.exports = { getAll, getById, create, update, remove }
