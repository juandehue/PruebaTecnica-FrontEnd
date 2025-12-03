import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../enviroments/enviroment';

export interface LoginResponse {
  id: number;
  email: string;
  name: string;
  roleId: number;
  roleName: string;
}

@Injectable({ providedIn: 'root' })

export class AuthService {
  private api = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<boolean> {
    return this.http.post<LoginResponse>(`${this.api}/login`, { email, password })
      .pipe(map(res => {
        // Guardar daos en LS cuando inicie sesion el usuario
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userId', res.id.toString());
        localStorage.setItem('email', res.email);
        localStorage.setItem('roleId', res.roleId.toString()); 
        localStorage.setItem('roleName', res.roleName); 
        return true;
      }));
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
  
  isAdmin(): boolean {
    return localStorage.getItem('roleName') === 'Admin';
  }


}
