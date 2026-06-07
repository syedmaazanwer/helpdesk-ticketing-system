import React, { Component } from 'react'
import { BrowserRouter as Router, Route } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@material-ui/core/styles'
import CssBaseline from '@material-ui/core/CssBaseline'

import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import Ticket from './components/Ticket'
import TicketsPage from './components/TicketsPage'
import KnowledgeBase from './components/KnowledgeBase'
import Reports from './components/Reports'
import CSVPage from './components/CSVPage'

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc3545' }
  },
  typography: { fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif' }
})

class App extends Component {
  render() {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline/>
        <Router>
          <div className="App">
            <Navbar />
            <div style={{minHeight:'calc(100vh - 64px)'}}>
              <Route exact path="/" component={Dashboard} />
              <Route exact path="/addTicket" component={Ticket} />
              <Route exact path="/tickets" component={TicketsPage} />
              <Route exact path="/knowledge" component={KnowledgeBase} />
              <Route exact path="/reports" component={Reports} />
              <Route exact path="/csv" component={CSVPage} />
            </div>
          </div>
        </Router>
      </ThemeProvider>
    )
  }
}

export default App