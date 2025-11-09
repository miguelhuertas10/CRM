import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GestionSegurosPageRoutingModule } from './gestion-seguros-routing.module';

import { GestionSegurosPage } from './gestion-seguros.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GestionSegurosPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [GestionSegurosPage]
})
export class GestionSegurosPageModule {}
