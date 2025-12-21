import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VehicleTypeRoutingModule } from './vehicle-type-routing.module';
import { VehicleTypeComponent } from './vehicle-type.component';


@NgModule({
  declarations: [VehicleTypeComponent],
  imports: [
    CommonModule,
    VehicleTypeRoutingModule
  ]
})
export class VehicleTypeModule { }
