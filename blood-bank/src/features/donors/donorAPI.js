import { addDonor, getDonors, updateDonor, deleteDonor } from '../../services/rtdbService'

export const fetchDonors = () => getDonors()
export const createDonor = (data) => addDonor(data)
export const editDonor = (id, data) => updateDonor(id, data)
export const removeDonor = (id) => deleteDonor(id)
