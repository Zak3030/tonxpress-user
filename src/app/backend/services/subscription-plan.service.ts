import { Injectable } from '@angular/core';
import { BaseService } from './base.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
export interface SubscriptionPlan {
  subscriptionPlanGuid: string;
  key: string;
  name: string;
  description?: string;
  durationType: 'Days' | 'Months' | 'Years' | 'Lifetime';
  durationValue: number;
  currency: string;
  price: number;
  whiteLabel: boolean;
  apiAccess: boolean;
  status: string;
  createdDate: string;
  lastModified: string;
}
@Injectable({
  providedIn: 'root'
})
export class SubscriptionPlanService extends BaseService{
  constructor(protected override _http: HttpClient, protected override router: Router) {
    super(_http, router);
  }
//API
  getSubscriptionPlans(options: { status?: string; params?: any } = {}): Observable<any> {
    const queryString = [options.params || '', options.status ? `status=${options.status}` : '']
      .filter(Boolean)
      .join('&');
    const url = `${this.baseUrl}/subscription-plan/list?${queryString}`;
    return this.handleRequest('GET', url);
  }
  //
 // Local JSON mapping
getsub_jsonLarge(params?: any): Observable<SubscriptionPlan[]> {
  return this._http.get<{ data: SubscriptionPlan[] }>('assets/demo/data/subscription-plan.json')
    .pipe(
      map(res => res?.data ?? []) // returns Observable<SubscriptionPlan[]>
    );
}


  getSubscriptionPlanDetails(options: { id: any }): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/details?id=${options.id}`;
    return this.handleRequest('GET', url);
  }

  createSubscriptionPlan(options: { requestBody: any }): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/create`;
    return this.handleRequest('POST', url, options.requestBody);
  }

  editSubscriptionPlanDetails(options: { requestBody: any }): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/details/edit`;
    return this.handleRequest('POST', url, options.requestBody);
  }

  removeSubscriptionPlan(id: any): Observable<any> {
    const url = `${this.baseUrl}/subscription-plan/remove?id=${id}`;
    return this.handleRequest('DELETE', url);
  }
}
