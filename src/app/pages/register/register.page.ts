import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { RegisterData } from '../../models/user.model';
import { AlertController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone:false
})
export class RegisterPage implements OnInit {

  registerData: RegisterData = {
    email: '',
    password: '',
    displayName: '',
    age: undefined,
    gender: undefined
  };

  showPassword: boolean = false;
  acceptTerms: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private alertController: AlertController,
    private loadingController: LoadingController
  ) { }

  ngOnInit() {
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async onRegister() {
    if (!this.validateForm()) {
      return;
    }

    if (!this.acceptTerms) {
      this.showAlert('Terms Required', 'Please accept the terms and conditions');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Creating your account...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      await this.authService.register(this.registerData);
      await loading.dismiss();
      
     
      await this.showAlert(
        'Account Created!', 
        'A verification email has been sent. Please verify your email to continue.',
        true
      );
    } catch (error: any) {
      await loading.dismiss();
      this.showAlert('Registration Failed', error.message);
    }
  }

  async onGoogleRegister() {
    if (!this.acceptTerms) {
      this.showAlert('Terms Required', 'Please accept the terms and conditions');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Connecting with Google...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      await this.authService.loginWithGoogle();
      await loading.dismiss();
      this.router.navigate(['/home']);
    } catch (error: any) {
      await loading.dismiss();
      this.showAlert('Registration Failed', error.message);
    }
  }

  async onFacebookRegister() {
    if (!this.acceptTerms) {
      this.showAlert('Terms Required', 'Please accept the terms and conditions');
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Connecting with Facebook...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      await this.authService.loginWithFacebook();
      await loading.dismiss();
      this.router.navigate(['/home']);
    } catch (error: any) {
      await loading.dismiss();
      this.showAlert('Registration Failed', error.message);
    }
  }

  onLogin() {
    this.router.navigate(['/login']);
  }

  openTerms() {
 
    console.log('Open terms');
  }

  openPrivacy() {
    
    console.log('Open privacy');
  }

  private validateForm(): boolean {
    if (!this.registerData.displayName || this.registerData.displayName.trim().length < 2) {
      this.showAlert('Invalid Name', 'Please enter your full name (at least 2 characters)');
      return false;
    }

    if (!this.registerData.email || !this.isValidEmail(this.registerData.email)) {
      this.showAlert('Invalid Email', 'Please enter a valid email address');
      return false;
    }

    if (!this.registerData.password || this.registerData.password.length < 6) {
      this.showAlert('Weak Password', 'Password must be at least 6 characters long');
      return false;
    }

    if (this.registerData.age && (this.registerData.age < 18 || this.registerData.age > 100)) {
      this.showAlert('Invalid Age', 'You must be between 18 and 100 years old');
      return false;
    }

    return true;
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private async showAlert(header: string, message: string, navigateToLogin: boolean = false) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: [{
        text: 'OK',
        handler: () => {
          if (navigateToLogin) {
            this.router.navigate(['/login']);
          }
        }
      }]
    });
    await alert.present();
  }
}
