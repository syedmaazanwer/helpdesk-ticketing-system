import React, { Component } from 'react'
import axios from 'axios'
import { Card, CardContent, Grid, Typography, Box } from '@material-ui/core'
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts'
import { WarningOutlined } from '@material-ui/icons'

class Dashboard extends Component {
  state = { tickets: [], loading: true }

  componentDidMount() {
    this.fetch()
  }

  fetch = () => {
    axios
      .get('/api/tickets')
      .then(res => this.setState({ tickets: res.data || [], loading: false }))
      .catch(err => { console.error(err); this.setState({ loading: false }) })
  }

  render() {
    const { tickets } = this.state
    const total = tickets.length
    const open = tickets.filter(t => t.status === 'Open').length
    const inprogress = tickets.filter(t => t.status === 'In Progress' || t.status === 'In Progress').length
    const resolved = tickets.filter(t => t.status === 'Resolved').length
    const high = tickets.filter(t => t.priority === 'High').length
    const slaBreaches = tickets.filter(t => t.status !== 'Resolved' && t.sla_due_date && new Date(t.sla_due_date) < new Date()).length

    const byStatus = Object.values(
      tickets.reduce((acc, t) => {
        acc[t.status] = acc[t.status] || { name: t.status || 'Unknown', value: 0 }
        acc[t.status].value++
        return acc
      }, {})
    )

    const byPriority = Object.values(
      tickets.reduce((acc, t) => {
        acc[t.priority] = acc[t.priority] || { name: t.priority || 'Unspecified', value: 0 }
        acc[t.priority].value++
        return acc
      }, {})
    )

    const byDept = Object.values(
      tickets.reduce((acc, t) => {
        acc[t.department] = acc[t.department] || { name: t.department || 'Unassigned', value: 0 }
        acc[t.department].value++
        return acc
      }, {})
    )

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF']

    return (
      <div>
        <h2>HelpDeskPro — Dashboard</h2>
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <Card style={{ flex: 1 }}>
            <CardContent>
              <h4>Total Tickets</h4>
              <h2>{total}</h2>
            </CardContent>
          </Card>
          <Card style={{ flex: 1 }}>
            <CardContent>
              <h4>Open</h4>
              <h2>{open}</h2>
            </CardContent>
          </Card>
          <Card style={{ flex: 1 }}>
            <CardContent>
              <h4>In Progress</h4>
              <h2>{inprogress}</h2>
            </CardContent>
          </Card>
          <Card style={{ flex: 1 }}>
            <CardContent>
              <h4>Resolved</h4>
              <h2>{resolved}</h2>
            </CardContent>
          </Card>
          <Card style={{ flex: 1 }}>
            <CardContent>
              <h4>High Priority</h4>
              <h2>{high}</h2>
            </CardContent>
          </Card>
          <Card style={{ flex: 1 }}>
            <CardContent>
              <h4>SLA Breaches</h4>
              <h2>{slaBreaches}</h2>
            </CardContent>
          </Card>
        </div>

        <div style={{ display: 'flex', gap: 24, marginTop: 24 }}>
          <div style={{ flex: 1 }}>
            <h4>Tickets by Status</h4>
            <PieChart width={400} height={250}>
              <Pie data={byStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {byStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>

          <div style={{ flex: 1 }}>
            <h4>Tickets by Priority</h4>
            <BarChart width={400} height={250} data={byPriority}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </div>

          <div style={{ flex: 1 }}>
            <h4>Tickets by Department</h4>
            <BarChart width={400} height={250} data={byDept}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </div>
        </div>
      </div>
    )
  }
}

export default Dashboard
