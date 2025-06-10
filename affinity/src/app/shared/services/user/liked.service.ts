import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LikedService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  addLike(likedId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/likes`, { likedId });
  }

  getLikedUsers(userId: number): Observable<number[]> {
    return this.http.get<number[]>(`${this.apiUrl}/likes/${userId}`);
  }

  removeLike(likedId: number) {
    return this.http.delete(`${this.apiUrl}/likes/${likedId}`);
  }

  getMatches(userId: number): Observable<number[]> {
    return this.http.get<number[]>(`${this.apiUrl}/matches/${userId}`);
  }

  getLikedYou(userId: number): Observable<number[]> {
    return this.http.get<number[]>(`${this.apiUrl}/liked-you/${userId}`);
  }
}
