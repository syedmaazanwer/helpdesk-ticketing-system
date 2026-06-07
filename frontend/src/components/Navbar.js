import React, { Component } from 'react'
import { Link, withRouter } from 'react-router-dom'
import { AppBar, Toolbar, Button, Box } from '@material-ui/core'
import { Dashboard as DashboardIcon, Assignment as AssignmentIcon, HelpOutline as HelpIcon, BarChart as BarChartIcon, CloudUpload as UploadIcon } from '@material-ui/icons'

class Navbar extends Component {
  render() {
    return (
      <AppBar position="static" style={{marginBottom:24}}>
        <Toolbar>
          <Box component="div" style={{flex:1}}>
            <span style={{fontSize:20, fontWeight:'bold'}}>HelpDeskPro</span>
          </Box>
          <Button color="inherit" component={Link} to="/" startIcon={<DashboardIcon/>}>Dashboard</Button>
          <Button color="inherit" component={Link} to="/tickets" startIcon={<AssignmentIcon/>}>Tickets</Button>
          <Button color="inherit" component={Link} to="/knowledge" startIcon={<HelpIcon/>}>Knowledge Base</Button>
          <Button color="inherit" component={Link} to="/reports" startIcon={<BarChartIcon/>}>Reports</Button>
          <Button color="inherit" component={Link} to="/csv" startIcon={<UploadIcon/>}>CSV</Button>
        </Toolbar>
      </AppBar>
    )
  }
}

export default withRouter(Navbar)