import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AutoAsignacionPageRoutingModule } from './auto-asignacion-routing.module';

import { AutoAsignacionPage } from './auto-asignacion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AutoAsignacionPageRoutingModule
  ],
  declarations: [AutoAsignacionPage]
})
export class AutoAsignacionPageModule {}
