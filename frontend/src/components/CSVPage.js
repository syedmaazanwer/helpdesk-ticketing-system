import React, { Component } from 'react'
import axios from 'axios'
import { Card, CardContent, Button, Box, TextField, Typography, Snackbar, Grid } from '@material-ui/core'
import Alert from '@material-ui/lab/Alert'
import { CloudUpload as UploadIcon, GetApp as DownloadIcon } from '@material-ui/icons'

class CSVPage extends Component {
  state = { file: null, message: { show: false, text: '', type: 'success' }, importing: false }

  onFile = e => this.setState({ file: e.target.files[0] })
  closeMsg = () => this.setState({ message: { show: false } })
  showMsg = (text, type = 'success') => this.setState({ message: { show: true, text, type } })

  importCSV = () => {
    if(!this.state.file) return this.showMsg('Select a CSV file', 'error')
    this.setState({ importing: true })
    const fd = new FormData()
    fd.append('file', this.state.file)
    axios.post('/api/tickets/import-csv', fd, { headers: {'Content-Type':'multipart/form-data'} }).then(res=>{
      this.setState({ importing: false, file: null })
      this.showMsg(`Successfully imported ${res.data.inserted?.length || 0} tickets`)
      setTimeout(() => window.location.reload(), 2000)
    }).catch(err=>{
      this.setState({ importing: false })
      this.showMsg('Import failed: ' + (err.response?.data?.error || err.message), 'error')
    })
  }

  exportCSV = () => {
    axios.get('/api/tickets/export-csv').then(res=>{
      const blob = new Blob([res.data], { type: 'text/csv' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'tickets.csv'
      a.click()
      window.URL.revokeObjectURL(url)
      this.showMsg('Tickets exported successfully')
    }).catch(err=>this.showMsg('Export failed', 'error'))
  }

  render(){
    const { file, message, importing } = this.state
    return (
      <Box p={3}>
        <Typography variant="h4" gutterBottom><strong>CSV Import / Export</strong></Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Import Tickets</Typography>
                <Typography variant="body2" paragraph>Upload a CSV file with columns: ticket_number, title, description, user_name, user_email, department, category, priority, status</Typography>
                <Box mb={2}>
                  <input type="file" accept=".csv" onChange={this.onFile} style={{display:'block', marginBottom:16}} />
                  {file && <Typography variant="body2" color="textSecondary">{file.name}</Typography>}
                </Box>
                <Button variant="contained" color="primary" startIcon={<UploadIcon/>} onClick={this.importCSV} disabled={!file || importing} fullWidth>
                  {importing? 'Importing...':'Import CSV'}
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Export Tickets</Typography>
                <Typography variant="body2" paragraph>Download all tickets as a CSV file for backup or analysis.</Typography>
                <Box mt={4}>
                  <Button variant="contained" color="primary" startIcon={<DownloadIcon/>} onClick={this.exportCSV} fullWidth>
                    Export CSV
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Snackbar open={message.show} autoHideDuration={4000} onClose={this.closeMsg}>
          <Alert onClose={this.closeMsg} severity={message.type}>{message.text}</Alert>
        </Snackbar>
      </Box>
    )
  }
}

export default CSVPage
