import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentMethodComponent } from './payment-method.component';
import { NewPaymentMethodComponent } from './new-payment-method/new-payment-method.component';

const routes: Routes = [
      { path: '', component: PaymentMethodComponent },
       { path: 'new', component: NewPaymentMethodComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentMethodRoutingModule { }
