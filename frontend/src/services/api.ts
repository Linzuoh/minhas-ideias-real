import type {
  Character,
  CreateCharacterRequest,
  CreateCharacterResponse,
} from '../types/Character';

const API_BASE_URL = 'http://localhost:3000';

class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async createCharacter(data: CreateCharacterRequest): Promise<CreateCharacterResponse> {
    const response = await fetch(`${API_BASE_URL}/characters/create`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create character');
    }

    return response.json();
  }

  async getCharacters(): Promise<Character[]> {
    const response = await fetch(`${API_BASE_URL}/characters`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch characters');
    }

    return response.json();
  }

  async getCharacter(id: string): Promise<Character> {
    const response = await fetch(`${API_BASE_URL}/characters/${id}`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch character');
    }

    return response.json();
  }

  async regenerateStory(id: string): Promise<Character> {
    const response = await fetch(`${API_BASE_URL}/ai/regenerate`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ id: parseInt(id) }),
    });

    if (!response.ok) {
      throw new Error('Failed to regenerate story');
    }

    return response.json();
  }

  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    return response.json();
  }

  async register(username: string, email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    });

    if (!response.ok) {
      throw new Error('Registration failed');
    }

    return response.json();
  }
}

export const apiService = new ApiService();
