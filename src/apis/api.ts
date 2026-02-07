import { httpClient } from "../axios_instance/httpClient"
import type { CreateUser, User } from "../types/user"


export const api = {
  getUsers: async (): Promise<User[]> => {
    const { data } = await httpClient.get('/users')
    return data
  },
  createUser: async (user: CreateUser): Promise<User> => {
    const { data } = await httpClient.post('/users', user)
    return data
  }
}