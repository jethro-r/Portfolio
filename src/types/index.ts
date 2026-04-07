// Existing types (for compatibility)
export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  responsibilities: string[];
  type: "work" | "volunteer" | "hobby";
}

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  location: string;
  bio: string;
  shortBio: string;
}

export interface NavLink {
  name: string;
  href: string;
}

// New types for database models
export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  description?: string;
  displayOrder: number;
}

export interface Recommendation {
  id: number;
  authorName: string;
  authorTitle: string;
  authorCompany: string;
  quote: string;
  featured: boolean;
  displayOrder: number;
}

export interface SkillCategoryWithId extends SkillCategory {
  id: number;
  displayOrder: number;
}

// Form input types (for admin)
export interface PersonalInfoInput {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  location: string;
  bio: string;
  shortBio: string;
}

export interface ExperienceInput {
  title: string;
  company: string;
  period: string;
  description: string;
  type: "work" | "volunteer" | "hobby";
  displayOrder?: number;
  technologies?: string[];
  responsibilities?: string[];
}

export interface ProjectInput {
  title: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  featured?: boolean;
  displayOrder?: number;
  technologies?: string[];
}

export interface EducationInput {
  degree: string;
  institution: string;
  period: string;
  description?: string;
  displayOrder?: number;
}

export interface RecommendationInput {
  authorName: string;
  authorTitle: string;
  authorCompany: string;
  quote: string;
  featured?: boolean;
  displayOrder?: number;
}

// API Response types
export interface ApiResponse<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  code?: string;
  details?: unknown[];
}

export type ApiResult<T> = ApiResponse<T> | ApiError;

// Admin types
export interface AdminUser {
  id: number;
  username: string;
}
