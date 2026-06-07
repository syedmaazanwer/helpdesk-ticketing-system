const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const { poolPromise, sql } = require('../db')
const csvParser = require('csv-parser')
const { Parser } = require('json2csv')

const tickets = express.Router()

// file upload config
const DIR = path.join(__dirname, '..', 'public')
if (!fs.existsSync(DIR)) fs.mkdirSync(DIR, { recursive: true })
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, DIR),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'))
})
const upload = multer({ storage })

// GET /api/tickets - all tickets
tickets.get('/', async (req, res) => {
    try {
        const pool = await poolPromise
        const result = await pool.request().query('SELECT * FROM Tickets ORDER BY created_at DESC')
        res.json(result.recordset)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to fetch tickets' })
    }
})

// GET /api/tickets/:id
tickets.get('/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10)
    try {
        const pool = await poolPromise
        const result = await pool.request().input('id', sql.Int, id).query('SELECT * FROM Tickets WHERE id = @id')
        if (result.recordset.length === 0) return res.status(404).json({ error: 'Ticket not found' })
        res.json(result.recordset[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to fetch ticket' })
    }
})

// POST /api/tickets - create
tickets.post('/', upload.single('img'), async (req, res) => {
    try {
        const {
            ticket_number,
            title,
            description,
            user_name,
            user_email,
            department,
            category,
            priority,
            status,
            assigned_to,
            created_date,
            sla_due_date,
            resolved_date,
            resolution_notes
        } = req.body

        if (!ticket_number || !title) return res.status(400).json({ error: 'ticket_number and title are required' })

        const img = req.file ? req.file.filename : null
        const pool = await poolPromise
        const request = pool.request()
        request.input('ticket_number', sql.NVarChar(30), ticket_number)
        request.input('title', sql.NVarChar(150), title)
        request.input('description', sql.NVarChar(sql.MAX), description || null)
        request.input('user_name', sql.NVarChar(100), user_name || null)
        request.input('user_email', sql.NVarChar(150), user_email || null)
        request.input('department', sql.NVarChar(100), department || null)
        request.input('category', sql.NVarChar(80), category || null)
        request.input('priority', sql.NVarChar(50), priority || 'Normal')
        request.input('status', sql.NVarChar(50), status || 'Open')
        request.input('assigned_to', sql.NVarChar(100), assigned_to || null)
        request.input('created_date', sql.Date, created_date ? new Date(created_date) : new Date())
        request.input('sla_due_date', sql.Date, sla_due_date ? new Date(sla_due_date) : null)
        request.input('resolved_date', sql.Date, resolved_date ? new Date(resolved_date) : null)
        request.input('resolution_notes', sql.NVarChar(sql.MAX), resolution_notes || null)
        request.input('img', sql.NVarChar(255), img)

        const insertQuery = `INSERT INTO Tickets (ticket_number,title,description,user_name,user_email,department,category,priority,status,assigned_to,created_date,sla_due_date,resolved_date,resolution_notes,img)
            OUTPUT INSERTED.*
            VALUES (@ticket_number,@title,@description,@user_name,@user_email,@department,@category,@priority,@status,@assigned_to,@created_date,@sla_due_date,@resolved_date,@resolution_notes,@img)`

        const result = await request.query(insertQuery)
        res.status(201).json(result.recordset[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to create ticket' })
    }
})

// PUT /api/tickets/:id - update
tickets.put('/:id', upload.single('img'), async (req, res) => {
    const id = parseInt(req.params.id, 10)
    try {
        const pool = await poolPromise
        const fields = req.body
        const img = req.file ? req.file.filename : null

        // build dynamic set clause
        const allowed = ['ticket_number','title','description','user_name','user_email','department','category','priority','status','assigned_to','created_date','sla_due_date','resolved_date','resolution_notes']
        const setClauses = []
        const request = pool.request()
        request.input('id', sql.Int, id)
        allowed.forEach(f => {
            if (fields[f] !== undefined) {
                setClauses.push(`${f} = @${f}`)
                if (f.endsWith('_date')) request.input(f, sql.Date, fields[f] ? new Date(fields[f]) : null)
                else if (f === 'description' || f === 'resolution_notes') request.input(f, sql.NVarChar(sql.MAX), fields[f])
                else request.input(f, sql.NVarChar(150), fields[f])
            }
        })
        if (img) {
            setClauses.push('img = @img')
            request.input('img', sql.NVarChar(255), img)
        }
        if (setClauses.length === 0) return res.status(400).json({ error: 'No fields to update' })

        const updateQuery = `UPDATE Tickets SET ${setClauses.join(', ')} OUTPUT INSERTED.* WHERE id = @id`
        const result = await request.query(updateQuery)
        res.json(result.recordset[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to update ticket' })
    }
})

// DELETE /api/tickets/:id
tickets.delete('/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10)
    try {
        const pool = await poolPromise
        const result = await pool.request().input('id', sql.Int, id).query('DELETE FROM Tickets OUTPUT DELETED.* WHERE id = @id')
        if (result.recordset.length === 0) return res.status(404).json({ error: 'Ticket not found' })
        res.json({ success: true })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to delete ticket' })
    }
})

// PATCH /api/tickets/:id/status
tickets.patch('/:id/status', async (req, res) => {
    const id = parseInt(req.params.id, 10)
    const { status } = req.body
    try {
        const pool = await poolPromise
        const request = pool.request()
        request.input('id', sql.Int, id)
        request.input('status', sql.NVarChar(50), status)
        // if status is Resolved, set resolved_date if not provided
        if (status && status.toLowerCase() === 'resolved') {
            request.input('resolved_date', sql.Date, new Date())
            const q = `UPDATE Tickets SET status = @status, resolved_date = @resolved_date OUTPUT INSERTED.* WHERE id = @id`
            const result = await request.query(q)
            return res.json(result.recordset[0])
        }
        const q = `UPDATE Tickets SET status = @status OUTPUT INSERTED.* WHERE id = @id`
        const result = await request.query(q)
        res.json(result.recordset[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to update status' })
    }
})

// PATCH /api/tickets/:id/resolve
tickets.patch('/:id/resolve', async (req, res) => {
    const id = parseInt(req.params.id, 10)
    const { resolution_notes, resolved_date } = req.body
    try {
        const pool = await poolPromise
        const request = pool.request()
        request.input('id', sql.Int, id)
        request.input('resolution_notes', sql.NVarChar(sql.MAX), resolution_notes || null)
        request.input('resolved_date', sql.Date, resolved_date ? new Date(resolved_date) : new Date())
        request.input('status', sql.NVarChar(50), 'Resolved')
        const q = `UPDATE Tickets SET status=@status, resolution_notes=@resolution_notes, resolved_date=@resolved_date OUTPUT INSERTED.* WHERE id = @id`
        const result = await request.query(q)
        res.json(result.recordset[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to resolve ticket' })
    }
})

// GET /api/tickets/export-csv
tickets.get('/export-csv', async (req, res) => {
    try {
        const pool = await poolPromise
        const result = await pool.request().query('SELECT * FROM Tickets ORDER BY created_at DESC')
        const records = result.recordset || []
        const parser = new Parser()
        const csv = parser.parse(records)
        res.header('Content-Type', 'text/csv')
        res.attachment('tickets.csv')
        return res.send(csv)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to export CSV' })
    }
})

// POST /api/tickets/import-csv
tickets.post('/import-csv', upload.single('file'), async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'CSV file is required' })
    const filePath = req.file.path
    const inserted = []
    const errors = []
    try {
        const pool = await poolPromise
        const stream = fs.createReadStream(filePath).pipe(csvParser())
        for await (const row of stream) {
            // required: ticket_number and title
            const ticket_number = row.ticket_number || row.ticketNumber || row['ticket number']
            const title = row.title || row.Title
            if (!ticket_number || !title) {
                errors.push({ row, error: 'ticket_number and title required' })
                continue
            }
            const request = pool.request()
            request.input('ticket_number', sql.NVarChar(30), ticket_number)
            request.input('title', sql.NVarChar(150), title)
            request.input('description', sql.NVarChar(sql.MAX), row.description || null)
            request.input('user_name', sql.NVarChar(100), row.user_name || row.userName || null)
            request.input('user_email', sql.NVarChar(150), row.user_email || row.userEmail || null)
            request.input('department', sql.NVarChar(100), row.department || null)
            request.input('category', sql.NVarChar(80), row.category || null)
            request.input('priority', sql.NVarChar(50), row.priority || 'Normal')
            request.input('status', sql.NVarChar(50), row.status || 'Open')
            request.input('assigned_to', sql.NVarChar(100), row.assigned_to || null)
            const created_date = row.created_date || row.createdAt || null
            request.input('created_date', sql.Date, created_date ? new Date(created_date) : new Date())
            const sla = row.sla_due_date || row.slaDueDate || null
            request.input('sla_due_date', sql.Date, sla ? new Date(sla) : null)
            request.input('resolved_date', sql.Date, null)
            request.input('resolution_notes', sql.NVarChar(sql.MAX), row.resolution_notes || null)

            const insertQuery = `INSERT INTO Tickets (ticket_number,title,description,user_name,user_email,department,category,priority,status,assigned_to,created_date,sla_due_date,resolved_date,resolution_notes)
                OUTPUT INSERTED.* VALUES (@ticket_number,@title,@description,@user_name,@user_email,@department,@category,@priority,@status,@assigned_to,@created_date,@sla_due_date,@resolved_date,@resolution_notes)`
            try {
                const r = await request.query(insertQuery)
                inserted.push(r.recordset[0])
            } catch (e) {
                errors.push({ row, error: e.message })
            }
        }
        // cleanup uploaded file
        fs.unlinkSync(filePath)
        res.json({ inserted, errors })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to import CSV', details: err.message })
    }
})

module.exports = tickets

module.exports = tickets