import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SubscriptionPlanRoutingModule } from './subscription-plan-routing.module';
import { SubscriptionPlanComponent } from './subscription-plan.component';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { RippleModule } from 'primeng/ripple';
import { MultiSelectModule } from 'primeng/multiselect';
import { DropdownModule } from 'primeng/dropdown';
import { ProgressBarModule } from 'primeng/progressbar';
import { ToastModule } from 'primeng/toast';
import { SliderModule } from 'primeng/slider';
import { RatingModule } from 'primeng/rating';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TagModule } from 'primeng/tag';
import { ToolbarModule } from 'primeng/toolbar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatListModule } from "@angular/material/list";
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from "@angular/material/card"
import { DialogModule } from 'primeng/dialog';
import { MaterialModule } from 'src/app/demo/components/uikit/material-module/material-module';
import { NewSubscriptionPlanComponent } from './new-subscription-plan/new-subscription-plan.component';
@NgModule({
  declarations: [SubscriptionPlanComponent, NewSubscriptionPlanComponent],
  imports: [
    CommonModule,
    MatTabsModule,
    MatCardModule,
    MaterialModule,
    SubscriptionPlanRoutingModule,
    FormsModule,
    ReactiveFormsModule,   // ✅ REQUIRED
    FormsModule,           // (optional but safe)
    TableModule,
    RatingModule,
    ButtonModule,
    SliderModule,
    InputTextModule,
    ToggleButtonModule,
    RippleModule,
    MultiSelectModule,
    DropdownModule,
    ProgressBarModule,
    ToastModule,
    TagModule,
    ToolbarModule,
    DialogModule,
    ReactiveFormsModule,
     
  ]
})
export class SubscriptionPlanModule { }
