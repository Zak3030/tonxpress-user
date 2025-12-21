import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CorporationRoutingModule } from './corporation-routing.module';
import { CorporationComponent } from './corporation.component';


@NgModule({
  declarations: [CorporationComponent],
  imports: [
    CommonModule,
    CorporationRoutingModule
  ]
})
export class CorporationModule { }
