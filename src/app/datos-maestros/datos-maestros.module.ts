import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DatosMaestrosPageRoutingModule } from './datos-maestros-routing.module';

import { DatosMaestrosPage } from './datos-maestros.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DatosMaestrosPageRoutingModule
  ],
  declarations: [DatosMaestrosPage]
})
export class DatosMaestrosPageModule {}
