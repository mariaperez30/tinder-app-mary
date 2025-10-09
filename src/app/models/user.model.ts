export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  emailVerified?: boolean;
}

export interface UserProfile extends User {
  age?: number;
  bio?: string;
  gender?: 'male' | 'female' | 'other';
  interests?: string[];
  photos?: string[];
  location?: {
    latitude: number;
    longitude: number;
    city?: string;
    country?: string;
  };
  preferences?: {
    minAge: number;
    maxAge: number;
    distance: number;
    gender: 'male' | 'female' | 'both';
  };
  createdAt?: Date;
  updatedAt?: Date;
  lastActive?: Date;
}

export interface RegisterData {
  email: string;
  password: string;
  displayName: string;
  age?: number;
  gender?: string;
}