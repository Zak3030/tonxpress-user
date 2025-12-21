import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class DocumentTypeService extends BaseService{
  constructor(protected override _http: HttpClient, protected override router: Router) {
    super(_http, router);
  }

  getDocumentTypes(options: { status?: string; params?: any } = {}): Observable<any> {
    const queryString = [options.params || '', options.status ? `status=${options.status}` : '']
      .filter(Boolean)
      .join('&');
    const url = `${this.baseUrl}/document-type/list?${queryString}`;
    return this.handleRequest('GET', url);
  }

  getDocumentTypeDetails(options: { id: any }): Observable<any> {
    const url = `${this.baseUrl}/document-type/details?id=${options.id}`;
    return this.handleRequest('GET', url);
  }

  createDocumentType(options: { requestBody: any }): Observable<any> {
    const url = `${this.baseUrl}/document-type/create`;
    return this.handleRequest('POST', url, options.requestBody);
  }

  editDocumentTypeDetails(options: { requestBody: any }): Observable<any> {
    const url = `${this.baseUrl}/document-type/details/edit`;
    return this.handleRequest('POST', url, options.requestBody);
  }

  removeDocumentType(id: any): Observable<any> {
    const url = `${this.baseUrl}/document-type/remove?id=${id}`;
    return this.handleRequest('DELETE', url);
  }
}
