import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { DocumentType } from 'src/app/backend/models/document-type.model';
import { DocumentTypeService } from 'src/app/backend/services/document-type.service';

@Component({
  selector: 'app-document-type',
  templateUrl: './document-type.component.html',
  styleUrls: ['./document-type.component.scss'],
  providers: [MessageService, ConfirmationService],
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
export class DocumentTypeComponent implements OnInit {
  loading: boolean = true;
  documentTypes: DocumentType[] = [];
  totalRecords: number = 0;
  pageNumber: number = 1;
  pageSize: number = 10;
  @ViewChild('filter') filter!: ElementRef;
  constructor(private documentTypeService: DocumentTypeService, private messageService: MessageService) { }

  ngOnInit(): void {
    this._getDocumentTypes();
  }

  _getDocumentTypes(options?: { event: any }): void {
    if (options && options !== undefined && options.event !== undefined && options.event.rows !== undefined) { // This is sufficient to check if options is defined
      this.loading = true;
      this.pageNumber = (options.event.first / options.event.rows + 1);
      this.pageSize = options.event.rows; // Rows per page
    }

    const pageNumberParm = `PageNumber=${this.pageNumber}`;
    const pageSizeParm = `PageSize=${this.pageSize}`;
    const params = [pageNumberParm, pageSizeParm].filter(Boolean).join('&');
    this.documentTypeService.getDocumentTypes({ params: params }).subscribe(
      {
        next: (response) => {
          this.loading = false;
          if (response) {
            if (response.data) {
              this.totalRecords = response.pagination.totalRecords;
              this.documentTypes = response.data.documentTypes; // Safely access nested properties
            } else {
              this.messageService.add({ severity: 'error', summary: response.status, detail: response.message });
            }
          } else {
          }
        },
        error: (error) => {
          this.loading = false;
          console.log(error); // Keep logging for debugging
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

  clear(table: Table) {
    table.clear();
    this.filter.nativeElement.value = '';
  }
}
