import { addRequest, getRequests, updateRequest, deleteRequest } from '../../services/rtdbService'

export const fetchRequests = () => getRequests()
export const createRequest = (data) => addRequest(data)
export const editRequest = (id, data) => updateRequest(id, data)
export const removeRequest = (id) => deleteRequest(id)
