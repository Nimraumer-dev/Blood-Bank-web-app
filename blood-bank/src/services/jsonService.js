import axios from 'axios'

const jsonApi = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 5000,
})

export const getLocalDonors = () => jsonApi.get('/donors').then(r => r.data)
export const getLocalRequests = () => jsonApi.get('/requests').then(r => r.data)
export const addLocalDonor = (data) => jsonApi.post('/donors', data).then(r => r.data)
export const addLocalRequest = (data) => jsonApi.post('/requests', data).then(r => r.data)
