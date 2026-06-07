import React, { Component } from 'react'
import axios from 'axios'
import { Card, CardContent, Grid, Typography, Box } from '@material-ui/core'
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Legend } from 'recharts'

class Reports extends Component {
  state = { tickets: [] }
  componentDidMount(){ this.fetch() }
  fetch = ()=> axios.get('/api/tickets').then(r=>this.setState({tickets:r.data||[]})).catch(console.error)

  render(){
    const { tickets } = this.state
    const byStatus = Object.values(tickets.reduce((acc,t)=>{ acc[t.status]=acc[t.status]||{name:t.status||'Unknown', value:0}; acc[t.status].value++; return acc },{})) 
    const byPriority = Object.values(tickets.reduce((acc,t)=>{ acc[t.priority]=acc[t.priority]||{name:t.priority||'Unspecified', value:0}; acc[t.priority].value++; return acc },{})) 
    const byDept = Object.values(tickets.reduce((acc,t)=>{ acc[t.department]=acc[t.department]||{name:t.department||'Unassigned', value:0}; acc[t.department].value++; return acc },{})) 
    const COLORS=['#8884d8','#82ca9d','#ffc658','#ff7f7f','#a28fd0']
    const open = tickets.filter(t=>t.status!=='Resolved').length
    const resolved = tickets.filter(t=>t.status==='Resolved').length
    return (
      <Box p={3}>
        <Typography variant="h4" gutterBottom><strong>Reports</strong></Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card><CardContent><Typography variant="h6" gutterBottom>Open vs Resolved</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart><Pie data={[{name:'Open', value:open},{name:'Resolved', value:resolved}]} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60}><Cell fill="#8884d8"/><Cell fill="#82ca9d"/></Pie><Tooltip/><Legend/></PieChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card><CardContent><Typography variant="h6" gutterBottom>By Priority</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={byPriority}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" fill="#82ca9d"/></BarChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </Grid>
          <Grid item xs={12}>
            <Card><CardContent><Typography variant="h6" gutterBottom>By Status</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={byStatus}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" fill="#8884d8"/></BarChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </Grid>
          <Grid item xs={12}>
            <Card><CardContent><Typography variant="h6" gutterBottom>By Department</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={byDept}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="value" fill="#ffc658"/></BarChart>
              </ResponsiveContainer>
            </CardContent></Card>
          </Grid>
        </Grid>
      </Box>
    )
  }
}

export default Reports

