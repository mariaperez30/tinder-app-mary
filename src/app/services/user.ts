import { Injectable } from '@angular/core';
import { 
  Firestore, 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc,
  Timestamp
} from '@angular/fire/firestore';
import { UserProfile } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usersCollection = 'users';

  constructor(private firestore: Firestore) {}

  async createUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
    try {
      const userRef = doc(this.firestore, `${this.usersCollection}/${uid}`);
      const profileData = {
        ...data,
        uid,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        lastActive: Timestamp.now()
      };
      
      await setDoc(userRef, profileData);
      console.log('User profile created:', uid);
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw error;
    }
  }

  async getUserProfile(uid: string): Promise<UserProfile | null> {
    try {
      const userRef = doc(this.firestore, `${this.usersCollection}/${uid}`);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        return userSnap.data() as UserProfile;
      }
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
    }
  }

  async updateUserProfile(uid: string, data: Partial<UserProfile>): Promise<void> {
    try {
      const userRef = doc(this.firestore, `${this.usersCollection}/${uid}`);
      const updateData = {
        ...data,
        updatedAt: Timestamp.now()
      };
      
      await updateDoc(userRef, updateData);
      console.log('User profile updated:', uid);
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }
}