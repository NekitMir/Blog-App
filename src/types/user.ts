export type User = {
  id: string
  login: string
  password: string
  registerDate: number | string
  roleId: string 
}

export type CreateUser = {
  login: string
  password: string,
  registerDate: string | number
  roleId: string
}