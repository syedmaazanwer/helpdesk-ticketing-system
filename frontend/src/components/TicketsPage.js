import React, { Component } from 'react'
import axios from 'axios'
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, MenuItem, Chip, Card, CardContent, Grid, InputBase, Snackbar
} from '@material-ui/core'
import Alert from '@material-ui/lab/Alert'
import { Edit as EditIcon, Delete as DeleteIcon, CheckCircle as ResolveIcon, Add as AddIcon, Search as SearchIcon } from '@material-ui/icons'

const priorities = ['Low','Normal','Medium','High']
const statuses = ['Open','In Progress','Waiting','Resolved']
const colors = { Open: 'info', 'In Progress': 'warning', Waiting: 'default', Resolved: 'success' }
const priorityColors = { Low: '#90ee90', Normal: '#87ceeb', Medium: '#ffa500', High: '#ff6347' }

class TicketsPage extends Component {
  state = {
    tickets: [], open: false, form: {}, editingId: null,
    searchTerm: '', statusFilter: '', priorityFilter: '',
    confirmDelete: null, message: { show: false, text: '', type: 'success' }
  }

  componentDidMount(){ this.fetch() }
  
  fetch = ()=> axios.get('/api/tickets').then(r=>this.setState({tickets:r.data||[]})).catch(e=>this.showMsg('Failed to load tickets', 'error'))

  filtered = ()=> {
    let { tickets, searchTerm, statusFilter, priorityFilter } = this.state
    return tickets.filter(t=> {
      const search = searchTerm.toLowerCase()
      const matchSearch = !search || t.ticket_number?.toLowerCase().includes(search) || t.title?.toLowerCase().includes(search) || 
                          t.user_name?.toLowerCase().includes(search) || t.department?.toLowerCase().includes(search) || t.category?.toLowerCase().includes(search)
      const matchStatus = !statusFilter || t.status === statusFilter
      const matchPriority = !priorityFilter || t.priority === priorityFilter
      return matchSearch && matchStatus && matchPriority
    })
  }

  openNew = ()=> this.setState({ open:true, form:{}, editingId:null })
  openEdit = (t)=> this.setState({ open:true, form: {...t}, editingId: t.id })
  close = ()=> this.setState({ open:false, form:{}, editingId:null })

  save = ()=>{
    const { editingId, form } = this.state
    if (!form.ticket_number || !form.title) return this.showMsg('Ticket number and title required', 'error')
    const payload = {...form}
    if(editingId){
      axios.put(`/api/tickets/${editingId}`, payload).then(()=>{this.fetch();this.close();this.showMsg('Ticket updated successfully')}).catch(e=>this.showMsg('Failed to update', 'error'))
    } else {
      const fd = new FormData()
      Object.keys(payload).forEach(k=>{ if(payload[k]!==undefined) fd.append(k,payload[k]) })
      axios.post('/api/tickets', fd, { headers: {'Content-Type':'multipart/form-data'} }).then(()=>{this.fetch();this.close();this.showMsg('Ticket created successfully')}).catch(e=>this.showMsg('Failed to create', 'error'))
    }
  }

  remove = ()=> {
    const id = this.state.confirmDelete
    if(!id) return
    axios.delete(`/api/tickets/${id}`).then(()=>{this.fetch();this.setState({confirmDelete:null});this.showMsg('Ticket deleted successfully')}).catch(e=>this.showMsg('Failed to delete', 'error'))
  }

  resolve = (id)=> axios.patch(`/api/tickets/${id}/resolve`, { resolution_notes: 'Resolved via UI' }).then(()=>{this.fetch();this.showMsg('Ticket resolved successfully')}).catch(e=>this.showMsg('Failed to resolve', 'error'))

  showMsg = (text, type = 'success')=> this.setState({ message: { show: true, text, type } })
  closeMsg = ()=> this.setState({ message: { show: false } })

  render(){
    const { tickets, open, form, confirmDelete, message } = this.state
    const filtered = this.filtered()
    
    return (
      <div style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2>Tickets</h2>
          <Button variant="contained" color="primary" startIcon={<AddIcon/>} onClick={this.openNew}>Add Ticket</Button>
        </div>

        <Card style={{ marginBottom: 24 }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth size="small" label="Search" placeholder="Ticket #, Title, User..." value={this.state.searchTerm} onChange={e=>this.setState({searchTerm:e.target.value})} InputProps={{startAdornment: <SearchIcon/>}} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth size="small" select label="Status" value={this.state.statusFilter} onChange={e=>this.setState({statusFilter:e.target.value})}>
                  <MenuItem value="">All</MenuItem>
                  {statuses.map(s=> <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth size="small" select label="Priority" value={this.state.priorityFilter} onChange={e=>this.setState({priorityFilter:e.target.value})}>
                  <MenuItem value="">All</MenuItem>
                  {priorities.map(p=> <MenuItem key={p} value={p}>{p}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3} style={{textAlign:'right', paddingTop:8}}>
                {this.state.searchTerm || this.state.statusFilter || this.state.priorityFilter? <Button onClick={()=>this.setState({searchTerm:'', statusFilter:'', priorityFilter:''})}>Clear Filters</Button> : null}
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <TableContainer component={Paper}>
          <Table size="small">
            <TableHead style={{backgroundColor:'#f5f5f5'}}>
              <TableRow>
                <TableCell><strong>Ticket #</strong></TableCell>
                <TableCell><strong>Title</strong></TableCell>
                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Dept</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Priority</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Assigned To</strong></TableCell>
                <TableCell><strong>Created</strong></TableCell>
                <TableCell><strong>SLA Due</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length===0? <TableRow><TableCell colSpan={11} align="center">No tickets found</TableCell></TableRow> : filtered.map(t=> (
                <TableRow key={t.id} hover>
                  <TableCell>{t.ticket_number}</TableCell>
                  <TableCell>{t.title}</TableCell>
                  <TableCell>{t.user_name}</TableCell>
                  <TableCell>{t.department}</TableCell>
                  <TableCell>{t.category}</TableCell>
                  <TableCell><Chip label={t.priority} style={{backgroundColor: priorityColors[t.priority] || '#ccc'}}/></TableCell>
                  <TableCell><Chip label={t.status} color={colors[t.status]||'default'} /></TableCell>
                  <TableCell>{t.assigned_to}</TableCell>
                  <TableCell>{t.created_date}</TableCell>
                  <TableCell>{t.sla_due_date}</TableCell>
                  <TableCell>
                    <Button size="small" startIcon={<EditIcon/>} onClick={()=>this.openEdit(t)} color="primary">Edit</Button>
                    <Button size="small" startIcon={<DeleteIcon/>} onClick={()=>this.setState({confirmDelete:t.id})} color="secondary">Delete</Button>
                    {t.status!=='Resolved'? <Button size="small" startIcon={<ResolveIcon/>} onClick={()=>this.resolve(t.id)} color="primary">Resolve</Button> : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Dialog open={open} onClose={this.close} maxWidth="md" fullWidth>
          <DialogTitle>{this.state.editingId? 'Edit Ticket':'Add Ticket'}</DialogTitle>
          <DialogContent style={{paddingTop: 16}}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Ticket Number" name="ticket_number" value={form.ticket_number||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Title" name="title" value={form.title||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="User Name" name="user_name" value={form.user_name||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="User Email" name="user_email" value={form.user_email||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Department" name="department" value={form.department||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Category" name="category" value={form.category||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth select label="Priority" name="priority" value={form.priority||'Normal'} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})}>
                {priorities.map(p=> <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </TextField></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth select label="Status" name="status" value={form.status||'Open'} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})}>
                {statuses.map(s=> <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </TextField></Grid>
              <Grid item xs={12} sm={6}><TextField fullWidth label="Assigned To" name="assigned_to" value={form.assigned_to||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Created Date" name="created_date" type="date" InputLabelProps={{shrink:true}} value={form.created_date||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="SLA Due Date" name="sla_due_date" type="date" InputLabelProps={{shrink:true}} value={form.sla_due_date||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Resolved Date" name="resolved_date" type="date" InputLabelProps={{shrink:true}} value={form.resolved_date||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} />
              </Grid>
              <Grid item xs={12}><TextField fullWidth label="Description" name="description" multiline rows={3} value={form.description||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
              <Grid item xs={12}><TextField fullWidth label="Resolution Notes" name="resolution_notes" multiline rows={3} value={form.resolution_notes||''} onChange={e=>this.setState({form:{...form,[e.target.name]: e.target.value}})} /></Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={this.close}>Cancel</Button>
            <Button color="primary" variant="contained" onClick={this.save}>Save</Button>
          </DialogActions>
        </Dialog>

        <Dialog open={confirmDelete!==null} onClose={()=>this.setState({confirmDelete:null})}>
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>Are you sure you want to delete this ticket?</DialogContent>
          <DialogActions>
            <Button onClick={()=>this.setState({confirmDelete:null})}>Cancel</Button>
            <Button color="secondary" onClick={this.remove}>Delete</Button>
          </DialogActions>
        </Dialog>

        <Snackbar open={message.show} autoHideDuration={4000} onClose={this.closeMsg}>
          <Alert onClose={this.closeMsg} severity={message.type}>{message.text}</Alert>
        </Snackbar>
      </div>
    )
  }
}

export default TicketsPage
