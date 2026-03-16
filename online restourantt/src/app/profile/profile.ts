import { Component, signal } from '@angular/core';
import { Service } from '../service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  constructor(public service: Service, public router: Router, public cookies: CookieService) {
    this.getUser();
  }

  myInfo = signal<any>(null);
  errorMsg = signal<string>('');

  getUser() {
    const token = this.cookies.get('user');
    console.log('Token:', token);

    if (!token) {
      this.errorMsg.set('No token found. Please log in again.');
      return;
    }

    this.service.profileInfo().subscribe({
      next: (data: any) => {
        console.log('Profile data:', data);
        this.myInfo.set(data);
      },
      error: (err: any) => {
        console.error('Profile error:', err);
        this.errorMsg.set('Could not load profile. Please log in again.');
      }
    });
  }

  signOut() {
    this.cookies.delete('user');
    this.router.navigate(['/']);
  }
}
