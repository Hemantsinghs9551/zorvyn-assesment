import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { generateMockTransactions } from '../data/mockTransactions'

function createId() {
  // crypto.randomUUID may not exist in all environments.
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `tx_${Math.random().toString(16).slice(2)}_${Date.now()}`
}

const defaultFilters = {
  query: '',
  type: 'all',
  sortBy: 'date',
  sortDir: 'desc',
}

export const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: generateMockTransactions(60),
      role: 'admin',
      darkMode: true,
      filters: defaultFilters,
      actions: {
        addTransaction: (payload) => {
          const id = createId()
          set((state) => ({
            transactions: [{ id, ...payload }, ...state.transactions].sort((a, b) => b.date.localeCompare(a.date)),
          }))
        },
        editTransaction: (id, payload) => {
          set((state) => ({
            transactions: state.transactions.map((t) => (t.id === id ? { ...t, ...payload } : t)),
          }))
        },
        deleteTransaction: (id) => {
          set((state) => ({
            transactions: state.transactions.filter((t) => t.id !== id),
          }))
        },
        setFilters: (filters) => {
          set((state) => ({
            filters: {
              ...state.filters,
              ...filters,
            },
          }))
        },
        setRole: (role) => {
          set({ role })
        },
        setDarkMode: (darkMode) => {
          set({ darkMode })
        },
      },
    }),
    {
      name: 'finance-dashboard-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        filters: state.filters,
      }),
    },
  ),
)

export function getRoleFromStore(role) {
  return role === 'admin'
    ? 'admin'
    : 'viewer'
}

export function isAdmin(role) {
  return role === 'admin'
}

