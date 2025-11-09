import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ActualizacionVehiculosPageRoutingModule } from './actualizacion-vehiculos-routing.module';

import { ActualizacionVehiculosPage } from './actualizacion-vehiculos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ActualizacionVehiculosPageRoutingModule
  ],
  declarations: [ActualizacionVehiculosPage]
})
export class ActualizacionVehiculosPageModule {}
