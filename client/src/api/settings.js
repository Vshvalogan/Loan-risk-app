import api from './axios'

export const getProviders = () => api.get('/settings/providers').then(r => r.data.providers)
export const addProvider = (data) => api.post('/settings/providers', data).then(r => r.data.provider)
export const activateProvider = (id) => api.put(`/settings/providers/${id}/activate`).then(r => r.data)
export const deleteProvider = (id) => api.delete(`/settings/providers/${id}`).then(r => r.data)

export const getPrompts = () => api.get('/settings/prompts').then(r => r.data.prompts)
export const addPrompt = (data) => api.post('/settings/prompts', data).then(r => r.data.prompt)
export const activatePrompt = (id) => api.put(`/settings/prompts/${id}/activate`).then(r => r.data)
export const updatePrompt = (id, data) => api.put(`/settings/prompts/${id}`, data).then(r => r.data)