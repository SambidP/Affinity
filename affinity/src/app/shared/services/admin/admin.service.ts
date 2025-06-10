import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getFlaggedUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/flagged-users`);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${id}`);
  }

  flagUser(flaggedId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/flags`, { flaggedId });
  }
}
