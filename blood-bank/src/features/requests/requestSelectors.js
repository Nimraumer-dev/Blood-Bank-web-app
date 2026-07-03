export const selectRequests = (state) => state.requests.list
export const selectRequestsLoading = (state) => state.requests.loading
export const selectRequestsError = (state) => state.requests.error
export const selectUrgentRequests = (state) => state.requests.list.filter(r => r.isUrgent && !r.isFulfilled)
export const selectFulfilledRequests = (state) => state.requests.list.filter(r => r.isFulfilled)
export const selectActiveRequests = (state) => state.requests.list.filter(r => !r.isFulfilled)
