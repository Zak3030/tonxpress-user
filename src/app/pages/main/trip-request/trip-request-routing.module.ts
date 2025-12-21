import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripRequestComponent } from './trip-request.component';

const routes: Routes = [
    { path: '', component: TripRequestComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripRequestRoutingModule { }
