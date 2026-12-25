import axios from 'axios'
import type { AxiosResponse } from 'axios'

const api = axios.create({
  baseURL: '/',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function axiosWrapper<T>(
  request: Promise<AxiosResponse<T>>,
): Promise<Pick<AxiosResponse<T>, 'status' | 'data' | 'headers'>> {
  const { status, data, headers } = await request
  return { status, data, headers }
}

export default api
