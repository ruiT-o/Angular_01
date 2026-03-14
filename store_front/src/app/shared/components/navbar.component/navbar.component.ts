import { Component, HostListener, OnInit } from '@angular/core';
import { Router, RouterLink , RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {

  currentUser: User | null = null;
  itemCount = 0;
  scrolled = false;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {}

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 20;
  }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.cartService.cart$.subscribe(() => {
      this.itemCount = this.cartService.getItemCount();
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  /*
  ¿Qué es routerLinkActive? Angular agrega automáticamente la clase que le indiques 
  cuando la ruta está activa. [routerLinkActiveOptions]="{exact: true}" en el 
  catálogo es importante porque / coincide con todas las rutas, con exact: true 
  solo se marca cuando la URL es exactamente /.
  
  */
}