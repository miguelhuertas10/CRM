import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ActualizacionClientesPageRoutingModule } from './actualizacion-clientes-routing.module';

import { ActualizacionClientesPage } from './actualizacion-clientes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ActualizacionClientesPageRoutingModule
  ],
  declarations: [ActualizacionClientesPage]
})
export class ActualizacionClientesPageModule {}
