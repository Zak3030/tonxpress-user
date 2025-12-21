import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, finalize, map, Observable, throwError, timeout } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class BaseService {
  protected readonly TIMEOUT_DURATION = 45000; // Timeout duration
  protected baseUrl: string = environment.baseURL; // Replace with your environment variable

  constructor(protected _http: HttpClient, protected router: Router) {}

  protected handleRequest<T>(method: string, url: string, body?: any): Observable<T> {
    const request$ =
      method === 'GET'
        ? this._http.get<T>(url, this.getHttpJwtOptions())
        : method === 'POST'
        ? this._http.post<T>(url, body, this.getHttpJwtOptions())
        : this._http.delete<T>(url, this.getHttpJwtOptions());

    return request$.pipe(
      timeout(this.TIMEOUT_DURATION),
      map((response: T) => response),
      catchError((error: any) => this.handleError(error)),
      finalize(() => {
        // console.log('Request is over');
      })
    );
  }

  protected handleMultipartHttpRequest<T>(method: string, url: string, body?: any): Observable<T> {
    const request$ =
      method === 'POST'
        ? this._http.post<T>(url, body, this.getMultipartHttpOptions())
        : this._http.delete<T>(url, this.getMultipartHttpOptions());

    return request$.pipe(
      timeout(this.TIMEOUT_DURATION),
      map((response: T) => response),
      catchError((error: any) => this.handleError(error)),
      finalize(() => {
        // console.log('Request is over');
      })
    );
  }

  protected getHttpJwtOptions() {
    const token = this.getToken();
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        accept: 'text/plain',
        Authorization: `Bearer ${token}`,
      }),
    };
  }

  protected getMultipartHttpOptions() {
    const token = this.getToken();
    return {
      headers: new HttpHeaders({
        accept: 'text/plain',
        Authorization: `Bearer ${token}`,
      }),
    };
  }

  protected getHttpOptions() {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        accept: 'text/plain',
      }),
    };
  }

  protected getToken(): string | null {
    return localStorage.getItem('token'); // Or wherever you store the token
  }

  protected handleError(error: any): Observable<never> {
    if (error.status === 401) {
      this.handleUnauthorized();
    }
    return throwError(error);
  }

  protected handleUnauthorized(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('appName');
    this.router.navigate(['/auth/login']);
  }
}
