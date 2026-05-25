import api from './axios'

export const addCustomer = (batchId, formData) =>
  api.post(`/batches/${batchId}/customers`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data.customer)

export const getCustomers = (batchId) =>
  api.get(`/batches/${batchId}/customers`).then(r => r.data.customers)

export const getCustomer = (batchId, customerId) =>
  api.get(`/batches/${batchId}/customers/${customerId}`).then(r => r.data.customer)

export const deleteCustomer = (batchId, customerId) =>
  api.delete(`/batches/${batchId}/customers/${customerId}`).then(r => r.data)