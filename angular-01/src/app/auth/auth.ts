import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  //private url = 'http://localhost:8080/api/login';
  private url = `${environment.apiUrl}/api/login`; // ← cambia esto

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<any>(this.url, { username, password }).pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}