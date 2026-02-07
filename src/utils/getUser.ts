import { api } from "../apis/api"
import type { User } from "../types/user"

export const getUser = async (userLogin: string): Promise<User | null> => {
  const users = await api.getUsers()
  return users.find(({login}) => login === userLogin) ?? null
}