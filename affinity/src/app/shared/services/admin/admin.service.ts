import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private apiUrl = 'http://localhost:3000/api';
  private hostUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  public getFlaggedUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/flagged-users`).pipe(
      map((users) =>
        users.map((u) => ({
          ...u,
          photos: u.photos.map((p) => `${this.hostUrl}${p}`),
        }))
      )
    );
  }

  public deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${id}`);
  }

  public flagUser(flaggedId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/flags`, { flaggedId });
  }
}
