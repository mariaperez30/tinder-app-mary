import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-home-screen',
  templateUrl: './home-screen.page.html',
  styleUrls: ['./home-screen.page.scss'],
  standalone: false
})
export class HomeScreenPage implements OnInit {

  constructor(private router:Router) { }

  ngOnInit() {
  }
  onAgree() {
    console.log('User agreed to the rules');
    this.router.navigate(['/login'])
    
  }

}
