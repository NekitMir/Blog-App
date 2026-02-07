import { getUser } from '../utils/getUser'
import type { User } from "../types/user"
import { addUser } from '../utils/addUser'

export const server = {
  async authorize(authLogin: string, authPassword: string) {

    const user = await getUser(authLogin)

    if (!user) {
      return {
        error: 'Пользователь не найден',
        response: null,
      }
    }

    if (authPassword !== user.password) {
      return {
        error: 'Неверный пароль',
        response: null,
      }
    }

    const session = {
      logout() {
        console.log('Logout');
      },
      removeComment() {
        console.log('Remove comment');
      }
    }

    return {
      error: null,
      response: session
    }
  },

  async register(regLogin: string, regPassword: string) {

    const existingUser = await getUser(regLogin)

    if (existingUser) {
      return {
        error: 'Пользователь занят',
        response: null
      }
    }

    const createdUser: User = await addUser(regLogin, regPassword)

    const createdSession = (user: User) => {
      return {
        logout() {
          console.log('LogOut', user.id);
        }
      }
    }

    const session = createdSession(createdUser)

    return {
      error: null,
      response: session
    }
  }
}
