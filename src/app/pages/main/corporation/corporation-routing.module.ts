import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CorporationComponent } from './corporation.component';

const routes: Routes = [
    { path: '', component: CorporationComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CorporationRoutingModule { }
