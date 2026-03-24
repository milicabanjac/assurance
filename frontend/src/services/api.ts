import {
  Accumulation,
  Coverage,
  CreateAccumulationRequest,
  CreateCoverageRequest,
  PageResponse,
  StatusAverage,
  DailyCount,
  ClassOfBusiness,
  AccumulationStatus
} from 'types'

const API_BASE_URL = 'http://localhost:8080/api'

// Accumulations API
export const accumulationsApi = {
  async search(params: {
    name?: string
    classOfBusiness?: ClassOfBusiness
    status?: AccumulationStatus
    page?: number
    size?: number
    sortBy?: string
    sortDirection?: 'ASC' | 'DESC'
  }): Promise<PageResponse<Accumulation>> {
    const queryParams = new URLSearchParams()
    if (params.name) queryParams.append('name', params.name)
    if (params.classOfBusiness) queryParams.append('classOfBusiness', params.classOfBusiness)
    if (params.status) queryParams.append('status', params.status)
    if (params.page !== undefined) queryParams.append('page', params.page.toString())
    if (params.size !== undefined) queryParams.append('size', params.size.toString())
    if (params.sortBy) queryParams.append('sortBy', params.sortBy)
    if (params.sortDirection) queryParams.append('sortDirection', params.sortDirection)

    const response = await fetch(`${API_BASE_URL}/accumulations?${queryParams}`)
    if (!response.ok) throw new Error('Failed to fetch accumulations')
    return response.json()
  },

  async getById(id: number): Promise<Accumulation> {
    const response = await fetch(`${API_BASE_URL}/accumulations/${id}`)
    if (!response.ok) throw new Error('Failed to fetch accumulation')
    return response.json()
  },

  async create(data: CreateAccumulationRequest): Promise<Accumulation> {
    const response = await fetch(`${API_BASE_URL}/accumulations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || 'Failed to create accumulation')
    }
    return response.json()
  },

  async update(id: number, data: CreateAccumulationRequest): Promise<Accumulation> {
    const response = await fetch(`${API_BASE_URL}/accumulations/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || 'Failed to update accumulation')
    }
    return response.json()
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/accumulations/${id}`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Failed to delete accumulation')
  }
}

// Coverages API
export const coveragesApi = {
  async getById(id: number): Promise<Coverage> {
    const response = await fetch(`${API_BASE_URL}/coverages/${id}`)
    if (!response.ok) throw new Error('Failed to fetch coverage')
    return response.json()
  },

  async create(data: CreateCoverageRequest): Promise<Coverage> {
    const response = await fetch(`${API_BASE_URL}/coverages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || 'Failed to create coverage')
    }
    return response.json()
  },

  async update(id: number, data: CreateCoverageRequest): Promise<Coverage> {
    const response = await fetch(`${API_BASE_URL}/coverages/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || 'Failed to update coverage')
    }
    return response.json()
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/coverages/${id}`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Failed to delete coverage')
  }
}

// Analytics API
export const analyticsApi = {
  async getAverageSumByStatus(): Promise<StatusAverage[]> {
    const response = await fetch(`${API_BASE_URL}/analytics/average-sum-by-status`)
    if (!response.ok) throw new Error('Failed to fetch analytics')
    return response.json()
  },

  async getDailyAccumulationCounts(): Promise<DailyCount[]> {
    const response = await fetch(`${API_BASE_URL}/analytics/daily-accumulation-counts`)
    if (!response.ok) throw new Error('Failed to fetch analytics')
    return response.json()
  }
}
