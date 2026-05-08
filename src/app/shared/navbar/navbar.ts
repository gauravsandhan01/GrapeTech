import { Component,HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  // ✅ Mobile menu state
  isMenuOpen: boolean = false;

  // ✅ Toggle menu
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // ✅ Close menu
  closeMenu(): void {
    this.isMenuOpen = false;
  }

  // ✅ Auto close on scroll
  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isMenuOpen = false;
  }

 

}
