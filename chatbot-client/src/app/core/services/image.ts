import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { ImageResponse } from '../models/chat-request.model';

@Injectable({ providedIn: 'root' })
export class ImageService {
  private readonly apiUrl = `${environment.apiBaseUrl}/Chat/generate/image`;

  constructor(private http: HttpClient) {}

  generateImage(prompt: string): Observable<{ dataUrl: string }> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${environment.bearerToken}`
    });

    return this.http
      .post<ImageResponse>(this.apiUrl, { prompt }, { headers })
      .pipe(
        map(res => ({
          // Build a usable <img src> value from the raw base64
          dataUrl: `data:image/png;base64,${res.b64_json}`
        }))
      );
  }
}
