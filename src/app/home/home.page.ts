import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // <--- Importa Router
import { UserService } from './../services/user';
import { AuthService } from './../services/auth'; 
import { UserProfile } from './../models/user.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  user: UserProfile | null = null;

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private router: Router // <--- Inyecta Router aquí
  ) {}

  async ngOnInit() {
    const uid = this.authService.getCurrentUserId();
    if (uid) {
      this.user = await this.userService.getUserProfile(uid);
    }
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }
}