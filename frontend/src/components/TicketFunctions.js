import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const ticket = newTicket => {
  const formData = new FormData()
  if (newTicket.img) formData.append('img', newTicket.img)
  formData.append('ticket_number', newTicket.ticket_number || '')
  formData.append('title', newTicket.title)
  formData.append('description', newTicket.description || '')
  formData.append('user_name', newTicket.user_name || '')
  formData.append('user_email', newTicket.user_email || '')
  formData.append('department', newTicket.department || '')
  formData.append('category', newTicket.category || '')
  formData.append('priority', newTicket.priority || '')
  formData.append('status', newTicket.status || '')

  return api
    .post('tickets', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    .then(response => response.data)
}

export const getTicket = () => {
  return api
    .get('tickets')
    .then(response => response.data)
    .catch(err => {
      console.log(err)
    })
}
