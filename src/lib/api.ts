/**
 * API client configuration and utilities
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

class APIClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    
    // Load token from localStorage if available
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('access_token');
    }
  }

  setToken(token: string | null) {
    this.token = token;
    if (typeof window !== 'undefined') {
      if (token) {
        localStorage.setItem('access_token', token);
      } else {
        localStorage.removeItem('access_token');
      }
    }
  }

  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add authorization header if token exists
    if (this.token) {
      config.headers = {
        ...config.headers,
        'Authorization': `Bearer ${this.token}`,
      };
    }

    try {
      const response = await fetch(url, config);
      
      // Handle authentication errors
      if (response.status === 401) {
        this.setToken(null);
        window.location.href = '/login';
        throw new Error('Unauthorized');
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP ${response.status}`);
      }

      // Handle empty responses
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      
      return response.text() as unknown as T;
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Authentication endpoints
  async login(email: string, password: string) {
    const response = await this.request<{
      access_token: string;
      token_type: string;
      user: any;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    this.setToken(response.access_token);
    return response;
  }

  async register(userData: {
    email: string;
    username: string;
    full_name: string;
    password: string;
    organization?: string;
  }) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    await this.request('/auth/logout', { method: 'POST' });
    this.setToken(null);
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  // Dataset endpoints
  async getDatasets(params: {
    page?: number;
    size?: number;
    dataset_type?: string;
    access_level?: string;
    search?: string;
    tags?: string;
    sort_by?: string;
    sort_order?: string;
  } = {}) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, value.toString());
      }
    });

    const query = searchParams.toString() ? `?${searchParams.toString()}` : '';
    return this.request(`/datasets${query}`);
  }

  async getDataset(id: string) {
    return this.request(`/datasets/${id}`);
  }

  async createDataset(datasetData: any) {
    return this.request('/datasets', {
      method: 'POST',
      body: JSON.stringify(datasetData),
    });
  }

  async updateDataset(id: string, datasetData: any) {
    return this.request(`/datasets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datasetData),
    });
  }

  async deleteDataset(id: string) {
    return this.request(`/datasets/${id}`, {
      method: 'DELETE',
    });
  }

  async getDatasetStats() {
    return this.request('/datasets/stats/summary');
  }

  // Taxonomy endpoints
  async getSpecies(params: {
    search?: string;
    family?: string;
    conservation_status?: string;
    page?: number;
    size?: number;
  } = {}) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        searchParams.append(key, value.toString());
      }
    });

    const query = searchParams.toString() ? `?${searchParams.toString()}` : '';
    return this.request(`/taxonomy/species${query}`);
  }

  async getTaxonomicFamilies() {
    return this.request('/taxonomy/families');
  }

  // eDNA endpoints
  async uploadEDNASample(file: File, sampleName: string, location: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('sample_name', sampleName);
    formData.append('location', location);

    return this.request('/edna/upload', {
      method: 'POST',
      body: formData,
      headers: {
        // Remove Content-Type header to let browser set it with boundary
      },
    });
  }

  async getEDNASamples() {
    return this.request('/edna/samples');
  }

  async getEDNAResults(sampleId: string) {
    return this.request(`/edna/results/${sampleId}`);
  }

  // Oceanographic data endpoints
  async getOceanographicData() {
    return this.request('/oceanographic/');
  }

  async getOceanographicStats() {
    return this.request('/oceanographic/stats');
  }

  // File upload endpoints
  async uploadFile(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.request('/files/upload', {
      method: 'POST',  
      body: formData,
      headers: {},
    });
  }

  async getFile(fileId: string) {
    return this.request(`/files/${fileId}`);
  }
}

// Create singleton instance
export const apiClient = new APIClient();

// Export types for TypeScript
export interface User {
  id: string;
  email: string;
  username: string;
  full_name: string;
  role: 'admin' | 'scientist' | 'guest';
  organization?: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  last_login?: string;
}

export interface Dataset {
  id: string;
  title: string;
  description?: string;
  dataset_type: 'oceanography' | 'taxonomy' | 'otoliths' | 'edna' | 'ecosystem' | 'climate';
  access_level: 'public' | 'restricted' | 'private';
  created_by: string;
  created_at: string;
  updated_at: string;
  tags?: string[];
  size_bytes?: number;
  record_count?: number;
  format_types?: string[];
  download_count: number;
  view_count: number;
  metadata?: Record<string, any>;
}

export interface Species {
  id: string;
  scientific_name: string;
  common_name: string;
  family: string;
  habitat: string;
  distribution: string;
  conservation_status: string;
  max_length_cm: number;
  max_weight_kg: number;
  description: string;
  specimens_count: number;
}

export default apiClient;