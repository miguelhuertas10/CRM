import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AsignarVehiculosPageRoutingModule } from './asignar-vehiculos-routing.module';

import { AsignarVehiculosPage } from './asignar-vehiculos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AsignarVehiculosPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [AsignarVehiculosPage]
})
export class AsignarVehiculosPageModule {}
