import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User, UserCreate } from '../models/user.model';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroment';

@Injectable({ providedIn: 'root' })
export class UserService {
  private api = `${environment.apiUrl}/users`;
  
  constructor(private http: HttpClient) { }

  create(user: UserCreate): Observable<User> {
    return this.http.post<User>(this.api, user);
  }

  get(id: number): Observable<User> {
    return this.http.get<User>(`${this.api}/${id}`);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.api);
  }

}
