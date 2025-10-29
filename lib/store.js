import { create } from 'zustand'
import { dashboardsApi } from './api'

export const useDashboardStore = create((set, get) => ({
  dashboards: [],
  loading: false,
  query: '',
  async refresh() {
    set({ loading: true })
    try {
      const data = await dashboardsApi.list()
      set({ dashboards: data, loading: false })
    } catch (e) {
      set({ loading: false })
      throw e
    }
  },
  async create(name) {
    const d = await dashboardsApi.create(name)
    set({ dashboards: [d, ...get().dashboards] })
    return d
  },
  async remove(id) {
    await dashboardsApi.remove(id)
    set({ dashboards: get().dashboards.filter(d=>d.id!==id) })
  },
  setQuery(q){ set({ query: q }) }
}))
