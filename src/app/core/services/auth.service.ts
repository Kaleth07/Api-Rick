import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  login(email: string, password: string): boolean {
    if (email === 'admin@gmail.com' && password === '12345') {
      localStorage.setItem('logged', 'true');
      return true;
    }
    return false;
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('logged') === 'true';
  }

  logout() {
    localStorage.removeItem('logged');
  }
}