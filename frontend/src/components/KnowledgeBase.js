import React from 'react'
import { Card, CardContent, Grid, Typography, Box } from '@material-ui/core'
import { HelpOutline as HelpIcon } from '@material-ui/icons'

const articles = [
  {title:'Password Reset Steps', content:'1. Go to the login page and click "Forgot Password".\n2. Enter your email address.\n3. Check your email for reset link.\n4. Click the link and create a new password.\n5. Log in with new password.'},
  {title:'VPN Troubleshooting', content:'1. Ensure your VPN client is updated.\n2. Check your internet connection.\n3. Verify your VPN credentials.\n4. Try restarting the VPN client.\n5. If still not working, contact IT support.'},
  {title:'Outlook Not Syncing', content:'1. Open Outlook.\n2. Go to File > Account Settings > Account Settings.\n3. Check your email configuration.\n4. Enable Cached Mode if disabled.\n5. Restart Outlook.\n6. Verify internet connectivity.'},
  {title:'MFA Setup Issue', content:'1. Install an authenticator app (Google Authenticator, Microsoft Authenticator, Authy).\n2. Go to Security settings in your account.\n3. Enable Multi-Factor Authentication.\n4. Scan the QR code with your authenticator app.\n5. Enter the 6-digit code to verify.\n6. Save backup codes safely.'},
  {title:'Printer Troubleshooting', content:'1. Check if printer is powered on.\n2. Verify printer is connected to network.\n3. Clear print queue on your computer.\n4. Restart the printer.\n5. Check for paper jams and low ink.\n6. Reinstall printer drivers if needed.'},
  {title:'Slow Laptop Checklist', content:'1. Check available disk space (right-click drive > Properties).\n2. Run malware scan with Windows Defender.\n3. Restart your laptop.\n4. Close unnecessary programs in Task Manager.\n5. Update Windows and drivers.\n6. Check for hardware failures using system diagnostics.'}
]

export default function KnowledgeBase(){
  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom><strong>Knowledge Base</strong></Typography>
      <Typography variant="body2" color="textSecondary" paragraph>Find answers to common IT support questions.</Typography>
      
      <Grid container spacing={2}>
        {articles.map((a,i)=> (
          <Grid item xs={12} md={6} key={i}>
            <Card style={{height:'100%'}}>
              <CardContent>
                <Typography variant="h6" gutterBottom style={{display:'flex', alignItems:'center', gap:8}}>
                  <HelpIcon/> {a.title}
                </Typography>
                <Typography variant="body2" style={{whiteSpace:'pre-wrap', lineHeight:1.6}}>{a.content}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
