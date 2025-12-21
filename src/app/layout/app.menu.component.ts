import { Component, OnInit } from '@angular/core';
import { LayoutService } from './service/app.layout.service';

@Component({
  selector: 'app-menu',
  templateUrl: './app.menu.component.html'
})
export class AppMenuComponent implements OnInit {

  model: any[] = [];

  constructor(public layoutService: LayoutService) { }

  ngOnInit() {
    this.model = [
      {
        label: 'Home',
        items: [
          { label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/main/dashboard'] }
        ]
      },

      // ==================== ACCOUNT & USERS ====================
      {
        label: 'Account',
        icon: 'pi pi-fw pi-user-edit',
        items: [
          {
            label: 'Users & Permissions',
            icon: 'pi pi-fw pi-users',
            items: [
              { label: 'Roles', icon: 'pi pi-fw pi-key', routerLink: ['/main/roles'] },
              { label: 'Users', icon: 'pi pi-fw pi-user-plus', routerLink: ['/main/users'] },
              { label: 'Permissions', icon: 'pi pi-fw pi-lock', routerLink: ['/main/permissions'] }
            ]
          }
        ]
      },

      // ==================== TRUCK OWNERS ====================
      {
        label: 'Truck Owners',
        icon: 'pi pi-fw pi-truck',
        items: [
          {
            label: 'Owner ',
            icon: 'pi pi-fw pi-id-card',
            items: [
              { label: 'All Owners', icon: 'pi pi-fw pi-list', routerLink: ['/main/truck-owner']},
              { label: 'Vehicle List', icon: 'pi pi-fw pi-truck', routerLink: ['/owners/vehicles'] },
              { label: 'Owner Complaints', icon: 'pi pi-fw pi-exclamation-triangle', routerLink: ['/owners/complaints'] },
              { label: 'Owner Ratings', icon: 'pi pi-fw pi-star', routerLink: ['/owners/ratings'] },
              { label: 'Add New Owner', icon: 'pi pi-fw pi-plus-circle', routerLink: ['/owners/add'] }
            ]
          }
        ]
      },

      // ==================== SHIPPERS (LOAD POSTERS) ====================
      {
        label: 'Shippers',
        icon: 'pi pi-fw pi-box',
        items: [
          {
            label: 'Shipper ',
            icon: 'pi pi-fw pi-building',
            items: [
              { label: 'All Shippers', icon: 'pi pi-fw pi-users', routerLink: ['/shippers/list'] },
              { label: 'Posted Loads', icon: 'pi pi-fw pi-send', routerLink: ['/shippers/loads'] },
              { label: 'Active Bookings', icon: 'pi pi-fw pi-check-circle', routerLink: ['/shippers/bookings'] },
              { label: 'Shipper Reviews', icon: 'pi pi-fw pi-comments', routerLink: ['/shippers/reviews'] }
            ]
          }
        ]
      },

      // ==================== LOADS & BIDDING ====================
      {
        label: 'Loads & Bidding',
        icon: 'pi pi-fw pi-inbox',
        items: [
          { label: 'Available Loads', icon: 'pi pi-fw pi-clock', routerLink: ['/loads/available'] },
          { label: 'Active Transports', icon: 'pi pi-fw pi-directions', routerLink: ['/loads/active'] },
          { label: 'Completed Loads', icon: 'pi pi-fw pi-check-square', routerLink: ['/loads/completed'] },
          { label: 'Cancelled Loads', icon: 'pi pi-fw pi-times-circle', routerLink: ['/loads/cancelled'] }
        ]
      },

      // ==================== LOCATIONS & CONFIG ====================
      {
        label: 'Configuration',
        icon: 'pi pi-fw pi-cog',
        items: [
          {
            label: 'Location Setup',
            icon: 'pi pi-fw pi-map',
            items: [
              { label: 'Regions', icon: 'pi pi-fw pi-globe', routerLink: ['/config/regions'] },
              { label: 'Zones', icon: 'pi pi-fw pi-map-marker', routerLink: ['/config/zones'] },
              { label: 'City', icon: 'pi pi-fw pi-flag', routerLink: ['/config/woredas'] },
            ]
          },
          {
            label: 'System Settings',
            icon: 'pi pi-fw pi-sliders-h',
            items: [
              { label: 'Vehicle Types', icon: 'pi pi-fw pi-car', routerLink: ['/config/vehicle-types'] },
              { label: 'Document Types', icon: 'pi pi-fw pi-box', routerLink: ['/configuration/document-type'] },
              { label: 'Service Charge', icon: 'pi pi-fw pi-dollar', routerLink: ['/config/pricing'] },
              { label: 'Payment Methiod', icon: 'pi pi-fw pi-credit-card', routerLink: ['/config/payments'] },
               { label: 'Subscription Plan', icon: 'pi pi-fw pi-', routerLink: ['/configuration/subscription-plan'] }
            ]
          }
        ]
      },

      // ==================== REPORTS & ANALYTICS ====================
      {
        label: 'Reports',
        icon: 'pi pi-fw pi-chart-bar',
        items: [
          { label: 'Revenue Report', icon: 'pi pi-fw pi-chart-line', routerLink: ['/reports/revenue'] },
          { label: 'Load Statistics', icon: 'pi pi-fw pi-percentage', routerLink: ['/reports/loads'] },
          { label: 'Owner Performance', icon: 'pi pi-fw pi-trophy', routerLink: ['/reports/owners'] },
          { label: 'Shipper Activity', icon: 'pi pi-fw pi-trending-up', routerLink: ['/reports/shippers'] }
        ]
      }
    ];
  }
}