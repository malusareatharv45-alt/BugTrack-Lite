import API from './api'

export async function getBugs() {
  const response = await API.get('/bugs')
  return response.data.data
}

export async function createBug(bug) {
  const response = await API.post('/bugs', bug)
  return response.data.data
}

export async function deleteBug(id) {
  await API.delete(`/bugs/${id}`)
}
