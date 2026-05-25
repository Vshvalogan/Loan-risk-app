import api from './axios'

export const createBatch = () => api.post('/batches').then(r => r.data.batch)
export const getBatch = (batchId) => api.get(`/batches/${batchId}`).then(r => r.data.batch)
export const analyzeBatch = (batchId) => api.post(`/batches/${batchId}/analyze`).then(r => r.data)
export const getAllBatches = () => api.get('/batches').then(r => r.data.batches)