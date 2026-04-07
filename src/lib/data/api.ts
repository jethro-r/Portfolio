import {
  PersonalInfo,
  Experience,
  Project,
  SkillCategory,
  Education,
  Recommendation,
} from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}/api${endpoint}`, options);

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || 'API request failed');
  }

  const json = await res.json();
  return json.data as T;
}

// Personal Info
export async function getPersonalInfo(): Promise<PersonalInfo> {
  return fetchApi<PersonalInfo>('/personal');
}

// Skills
export async function getSkillCategories(): Promise<SkillCategory[]> {
  const categories = await fetchApi<any[]>('/skills');
  return categories.map((cat: any) => ({
    name: cat.name,
    skills: cat.skills,
  }));
}

// Experiences
export async function getExperiences(): Promise<Experience[]> {
  return fetchApi<Experience[]>('/experiences');
}

export async function getExperience(id: number): Promise<Experience> {
  return fetchApi<Experience>(`/experiences/${id}`);
}

// Projects
export async function getProjects(): Promise<Project[]> {
  return fetchApi<Project[]>('/projects');
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return fetchApi<Project[]>('/projects/featured');
}

export async function getProject(id: number): Promise<Project> {
  return fetchApi<Project>(`/projects/${id}`);
}

// Education
export async function getEducation(): Promise<Education[]> {
  return fetchApi<Education[]>('/education');
}

// Recommendations
export async function getRecommendations(): Promise<Recommendation[]> {
  return fetchApi<Recommendation[]>('/recommendations');
}

// Admin API functions (require authentication)
export async function apiPost<T>(endpoint: string, data: unknown): Promise<T> {
  return fetchApi<T>(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function apiPut<T>(endpoint: string, data: unknown): Promise<T> {
  return fetchApi<T>(endpoint, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function apiDelete<T>(endpoint: string): Promise<T> {
  return fetchApi<T>(endpoint, {
    method: 'DELETE',
  });
}
