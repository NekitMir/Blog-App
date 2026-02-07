import { api } from "../apis/api"
import type { User } from '../types/user'
import { getRandomDate } from './generateDate'

export const addUser = async (login: string, password: string): Promise<User> => {
  const newUser = {
    login,
    password,
    registerDate: getRandomDate(365),
    roleId: 'i13'
  }
  
  return await api.createUser(newUser)
}