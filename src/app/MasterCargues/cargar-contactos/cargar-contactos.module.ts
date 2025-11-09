import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CargarContactosPageRoutingModule } from './cargar-contactos-routing.module';

import { CargarContactosPage } from './cargar-contactos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CargarContactosPageRoutingModule
  ],
  declarations: [CargarContactosPage]
})
export class CargarContactosPageModule {}
