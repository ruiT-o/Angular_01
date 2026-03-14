import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, from } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model'; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUserFromStorage();
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
      tap(response => this.saveSession(response))
    );
  }

  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, request).pipe(
      tap(response => this.saveSession(response))
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === 'ADMIN';
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  private saveSession(response: AuthResponse): void {
    localStorage.setItem('token', response.token);
    const user: User = {
      name: response.name,
      email: response.email,
      role: response.role as 'ADMIN' | 'USER'
    };
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  private loadUserFromStorage(): void {
    const user = localStorage.getItem('user');
    if (user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }
  
  //oauth2
  saveGoogleSession(response: AuthResponse): void {
  this.saveSession(response);
}
}

/*
¿Qué es BehaviorSubject? Es un Observable especial que siempre tiene un valor 
actual. Cualquier componente puede suscribirse a currentUser$ y recibir
el usuario actual inmediatamente, y también recibir actualizaciones cuando 
el usuario cambia (login/logout). Es perfecto para manejar estado global
 del usuario.


¿Por qué tap en login y register? tap ejecuta un efecto secundario sin modificar
 el valor del Observable. Lo usamos para guardar el token en localStorage
  cuando el login es exitoso, sin interrumpir el flujo del Observable.

*/