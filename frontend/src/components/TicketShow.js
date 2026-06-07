import React, { Component } from 'react'
import axios from 'axios'
import Table from '@material-ui/core/Table'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableContainer from '@material-ui/core/TableContainer'
import TableHead from '@material-ui/core/TableHead'
import TableRow from '@material-ui/core/TableRow'
import Paper from '@material-ui/core/Paper'
import { Button, Modal, Badge } from 'react-bootstrap'

class ShowTickets extends Component {
  constructor() {
    super()
    this.state = { data: [], show: false, message: '', id: null, search: '', role: 0 }
  }

  componentDidMount() {
    try {
      const token = localStorage.usertoken
      if (token) {
        // optional decode if jwt present
      }
    } catch (e) {}
    this.getTicket()
  }

  getTicket = () => {
    return axios
      .get('/api/tickets')
      .then(response => {
        this.setState({ data: response.data || [] })
      })
      .catch(err => console.log(err))
  }

  changeStatus = (id, status) => {
    return axios.patch(`/api/tickets/${id}/status`, { status }).then(() => this.getTicket())
  }

  handleShow = id => this.setState({ show: true, id })
  handleClose = () => this.setState({ show: false, id: null, message: '' })

  handleAddMessage = () => {
    const { id, message } = this.state
    // Temporarily map message to resolution_notes (or extend later)
    axios
      .put(`/api/tickets/${id}`, { resolution_notes: message })
      .then(() => {
        this.getTicket()
        this.handleClose()
      })
      .catch(err => console.log(err))
  }

  render() {
    return (
      <div className="container">
        <div className="jumbotron mt-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>HelpDeskPro — Tickets</h3>
            <input placeholder="Search" value={this.state.search} onChange={e => this.setState({ search: e.target.value })} />
          </div>

          <TableContainer component={Paper}>
            <Table size="small" aria-label="tickets table">
              <TableHead>
                <TableRow>
                  <TableCell>Ticket #</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Assigned To</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>SLA Due</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {this.state.data
                  .filter(t => {
                    if (!this.state.search) return true
                    const s = this.state.search.toLowerCase()
                    return (t.title || '').toLowerCase().includes(s) || (t.ticket_number || '').toLowerCase().includes(s)
                  })
                  .map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{row.ticket_number}</TableCell>
                      <TableCell>{row.title}</TableCell>
                      <TableCell>{row.user_name}</TableCell>
                      <TableCell>{row.department}</TableCell>
                      <TableCell>{row.priority}</TableCell>
                      <TableCell>
                        <Badge variant={row.status === 'Resolved' ? 'success' : 'primary'}>{row.status}</Badge>
                      </TableCell>
                      <TableCell>{row.assigned_to}</TableCell>
                      <TableCell>{row.created_date}</TableCell>
                      <TableCell>{row.sla_due_date}</TableCell>
                      <TableCell>
                        <Button size="sm" variant="info" onClick={() => this.handleShow(row.id)} className="mr-1">
                          Add Note
                        </Button>
                        <Button size="sm" variant="success" onClick={() => this.changeStatus(row.id, 'Resolved')} className="mr-1">
                          Resolve
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => axios.delete(`/api/tickets/${row.id}`).then(() => this.getTicket())}>
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Modal show={this.state.show} onHide={this.handleClose}>
            <Modal.Header closeButton>
              <Modal.Title>Add Note</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div>
                <label>Note</label>
                <input className="form-control" value={this.state.message} onChange={e => this.setState({ message: e.target.value })} />
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={this.handleClose}>
                Close
              </Button>
              <Button variant="primary" onClick={this.handleAddMessage}>
                Save
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
    )
  }
}

export default ShowTickets
