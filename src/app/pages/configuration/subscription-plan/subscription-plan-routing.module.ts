import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubscriptionPlanComponent } from './subscription-plan.component';
import { NewSubscriptionPlanComponent } from './new-subscription-plan/new-subscription-plan.component';

const routes: Routes = [
      { path: '', component: SubscriptionPlanComponent },
        { path: 'new', component: NewSubscriptionPlanComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubscriptionPlanRoutingModule { }
