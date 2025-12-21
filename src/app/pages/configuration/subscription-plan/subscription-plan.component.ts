import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
// import { SubscriptionPlan } from 'src/app/backend/models/subscription-plan.model';
import { SubscriptionPlan, SubscriptionPlanService } from 'src/app/backend/services/subscription-plan.service';

@Component({
  selector: 'app-subscription-plan',
  templateUrl: './subscription-plan.component.html',
  styleUrls: ['./subscription-plan.component.scss'],
  providers: [MessageService],
  styles: [`
    :host ::ng-deep  .p-frozen-column {
        font-weight: bold;
    }

    :host ::ng-deep .p-datatable-frozen-tbody {
        font-weight: bold;
    }

    :host ::ng-deep .p-progressbar {
        height:.5rem;
    }
`]
})
export class SubscriptionPlanComponent implements OnInit {
  loading: boolean = true;
  subscriptionPlans: SubscriptionPlan[] = [];
  selectedSubscriptionPlans: SubscriptionPlan[] = [];
  totalRecords: number = 0;
  pageNumber: number = 1;
  pageSize: number = 10;
  @ViewChild('filter') filter!: ElementRef;
  constructor(private subscriptionPlanService: SubscriptionPlanService, private messageService: MessageService) { }

  ngOnInit(): void {
    this._getSubscriptionPlans();
  }
  _getSubscriptionPlans(options?: { event: any }): void {
  if (options?.event?.rows) { 
    this.loading = true;
    this.pageNumber = (options.event.first / options.event.rows + 1);
    this.pageSize = options.event.rows;
  }

  this.subscriptionPlanService.getsub_jsonLarge().subscribe({
    next: (subscriptionPlans:SubscriptionPlan[]) => {
      this.loading = false;
      this.subscriptionPlans = subscriptionPlans; // now subscriptionPlans is already an array
      console.log(this.subscriptionPlans);
      this.totalRecords = subscriptionPlans.length; // no pagination in local JSON
    },
    error: (error) => {
      this.loading = false;
      console.error(error);
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load subscription plans.' });
    }
  });
}
  getSeverity(status: string) {
    let statusResult: string = "";
    switch (status) {
      case 'Active':
        statusResult = 'success';
        return 'success';
      case 'Inactive':
        statusResult = 'danger';
        return 'danger';
      case 'Archived':
        statusResult = 'warning';
        return 'warning';
    }
    return statusResult;
  }

  openNew() {
  }

  deleteSelectedProducts() {
    //  this.deleteProductsDialog = true;
  }

  clear(table: Table) {
    table.clear();
    this.filter.nativeElement.value = '';
  }
}
