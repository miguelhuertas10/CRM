import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VentasSegurosPageRoutingModule } from './ventas-seguros-routing.module';

import { VentasSegurosPage } from './ventas-seguros.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VentasSegurosPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [VentasSegurosPage]
})
export class VentasSegurosPageModule {}
