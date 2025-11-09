import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CargueVehiculosPageRoutingModule } from './cargue-vehiculos-routing.module';

import { CargueVehiculosPage } from './cargue-vehiculos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CargueVehiculosPageRoutingModule
  ],
  declarations: [CargueVehiculosPage]
})
export class CargueVehiculosPageModule {}
