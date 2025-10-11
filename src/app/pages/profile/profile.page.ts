import { Component } from '@angular/core';
import { SupabaseService } from '../../services/supabase';
import { UserService } from '../../services/user';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone:false
})
export class ProfilePage {
  profile: any = {
    firstName: '',
    lastName: '',
    country: '',
    photoURL: '',
    interests: []
  };
  defaultPhoto = 'assets/default-profile.png';

  passions: string[] = [
    'Harry potter', 'Music', 'Video games', 'Camping', 'Beer',
    'Yoga', 'Running', 'Travel', 'Instagram', 'Gym', 'J-Pop',
    'K-Pop', 'Skate boarding', 'Reading', 'Lo-Fi', 'Hicking',
    'Meditation', 'Sushi', 'Basketball', 'Football', 'Books'
  ];

  constructor(
    private supabaseService: SupabaseService,
    private userService: UserService,
    private authService: AuthService
  ) {
    this.loadProfile();
  }

  async loadProfile() {
    const uid = this.authService.getCurrentUserId();
    if (!uid) return;
    const data = await this.userService.getUserProfile(uid);
    if (data) this.profile = {...this.profile, ...data};
  }

  togglePassion(passion: string) {
    const idx = this.profile.interests.indexOf(passion);
    if (idx > -1) {
      this.profile.interests.splice(idx, 1);
    } else {
      this.profile.interests.push(passion);
    }
  }

  addPassion() {
  }

  async onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const uid = this.authService.getCurrentUserId();
      if (!uid) return;
      const url = await this.supabaseService.uploadImage(file, uid);
      this.profile.photoURL = url;
    }
  }

  async saveProfile() {
    const uid = this.authService.getCurrentUserId();
    if (!uid) return;
    await this.userService.updateUserProfile(uid, this.profile);
    // Puedes mostrar un toast de éxito aquí
  }
}