import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginResponse } from '../responses/user/login.response';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiBaseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // Corrected function name and parameter usage
  authenticate(loginType: 'facebook' | 'google'): Observable<string> {
    debugger;
    return this.http.get(
      `${this.apiBaseUrl}/social/login?login_type=${loginType}`,
      { responseType: 'text' }
    );
  }

  exchangeCodeForToken(
    code: string,
    loginType: 'facebook' | 'google'
  ): Observable<any> {
    debugger;
    const params = new HttpParams()
      .set('code', code)
      .set('login_type', loginType);

    return this.http.get<LoginResponse>(`${this.apiBaseUrl}/social/callback`, {
      params,
    });
  }
}
