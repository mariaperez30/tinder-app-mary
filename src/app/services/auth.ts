import { Injectable } from '@angular/core';
import { 
  Auth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  onAuthStateChanged,
  User,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  UserCredential
} from '@angular/fire/auth';
import { Observable, BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
import { UserService } from './user';
import { RegisterData } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private auth: Auth,
    private router: Router,
    private userService: UserService
  ) {
    onAuthStateChanged(this.auth, (user) => {
      this.currentUserSubject.next(user);
      console.log('Auth state changed:', user?.email);
    });
  }

  async register(data: RegisterData): Promise<UserCredential> {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        this.auth, 
        data.email, 
        data.password
      );

      if (userCredential.user && data.displayName) {
        await updateProfile(userCredential.user, {
          displayName: data.displayName
        });
      }

      if (userCredential.user) {
        await sendEmailVerification(userCredential.user);
      }

      await this.userService.createUserProfile(userCredential.user.uid, {
        uid: userCredential.user.uid,
        email: data.email,
        displayName: data.displayName,
        age: data.age,
        gender: data.gender as 'male' | 'female' | 'other' | undefined, 
        photoURL: '',
        interests: [],
        photos: [],
        createdAt: new Date(),
        updatedAt: new Date()
      });

      console.log('User registered successfully:', userCredential.user.uid);
      return userCredential;
    } catch (error: any) {
      console.error('Registration error:', error);
      throw this.handleAuthError(error);
    }
  }

  async login(email: string, password: string): Promise<UserCredential> {
    try {
      const userCredential = await signInWithEmailAndPassword(
        this.auth, 
        email, 
        password
      );
      console.log('User logged in successfully:', userCredential.user.uid);
      return userCredential;
    } catch (error: any) {
      console.error('Login error:', error);
      throw this.handleAuthError(error);
    }
  }

  async loginWithGoogle(): Promise<UserCredential> {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(this.auth, provider);

      const profileExists = await this.userService.getUserProfile(userCredential.user.uid);
      
      if (!profileExists) {
        await this.userService.createUserProfile(userCredential.user.uid, {
          uid: userCredential.user.uid,
          email: userCredential.user.email || '',
          displayName: userCredential.user.displayName || '',
          photoURL: userCredential.user.photoURL || '',
          interests: [],
          photos: [],
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }

      console.log('Google login successful:', userCredential.user.uid);
      return userCredential;
    } catch (error: any) {
      console.error('Google login error:', error);
      throw this.handleAuthError(error);
    }
  }

  async loginWithFacebook(): Promise<UserCredential> {
    try {
      const provider = new FacebookAuthProvider();
      const userCredential = await signInWithPopup(this.auth, provider);

      const profileExists = await this.userService.getUserProfile(userCredential.user.uid);
      
      if (!profileExists) {
        await this.userService.createUserProfile(userCredential.user.uid, {
          uid: userCredential.user.uid,
          email: userCredential.user.email || '',
          displayName: userCredential.user.displayName || '',
          photoURL: userCredential.user.photoURL || '',
          interests: [],
          photos: [],
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }

      console.log('Facebook login successful:', userCredential.user.uid);
      return userCredential;
    } catch (error: any) {
      console.error('Facebook login error:', error);
      throw this.handleAuthError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
      this.currentUserSubject.next(null);
      console.log('User logged out successfully');
      this.router.navigate(['/login']);
    } catch (error: any) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  async resetPassword(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(this.auth, email);
      console.log('Password reset email sent to:', email);
    } catch (error: any) {
      console.error('Password reset error:', error);
      throw this.handleAuthError(error);
    }
  }

  isAuthenticated(): Observable<boolean> {
    return new Observable(observer => {
      onAuthStateChanged(this.auth, (user) => {
        observer.next(!!user);
      });
    });
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getCurrentUserId(): string | null {
    return this.auth.currentUser?.uid || null;
  }

  private handleAuthError(error: any): Error {
    let message = 'An error occurred';

    switch (error.code) {
      case 'auth/email-already-in-use':
        message = 'This email is already registered';
        break;
      case 'auth/invalid-email':
        message = 'Invalid email address';
        break;
      case 'auth/weak-password':
        message = 'Password is too weak. Use at least 6 characters';
        break;
      case 'auth/user-not-found':
        message = 'No account found with this email';
        break;
      case 'auth/wrong-password':
        message = 'Incorrect password';
        break;
      case 'auth/too-many-requests':
        message = 'Too many failed attempts. Please try again later';
        break;
      case 'auth/popup-closed-by-user':
        message = 'Sign-in popup was closed';
        break;
      default:
        message = error.message || 'An unexpected error occurred';
    }

    return new Error(message);
  }
}