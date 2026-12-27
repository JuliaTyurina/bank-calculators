import { create } from 'zustand'
import { authorize, getMe, logout } from '@/app/api/api-utils'

// Пароль и токен не попадают в состояние приложения.
export const useStore = create((set) => ({
  isAuth: null,
  checkAuth: async () => {
    try {
      const data = await getMe()
      set({ isAuth: data.isAuth })
    } catch (error) {
      set({ isAuth: false })
      if (error.status !== 401) throw error
    }
  },
  login: async (password) => {
    await authorize(password)
    set({ isAuth: true })
  },
  logout: async () => {
    await logout()
    set({ isAuth: false })
  },
  resetAuth: () => set({ isAuth: false })
}))
