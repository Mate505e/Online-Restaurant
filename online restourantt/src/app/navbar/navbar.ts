import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Service } from '../service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(public service: Service) {
    this.loadCartCount();
    this.watchCartUpdates();
    this.service.cartCount$.subscribe(num => {
      this.cartCount.set(num);
    });
  }

  public cartCount = signal<number>(0);
  public menuOpen = signal<boolean>(false);

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  watchCartUpdates() {
    this.service.trailer.subscribe((data: any) => {
      this.cartCount.set(data);
    });
  }

  loadCartCount() {
    this.service.kalata().subscribe((data: any) => {
      this.cartCount.set(data.length);
      this.service.trailer.next(data.length);
    });
  }
}
