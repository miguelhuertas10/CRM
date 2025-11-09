import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ValidarPlacaPageRoutingModule } from './validar-placa-routing.module';

import { ValidarPlacaPage } from './validar-placa.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ValidarPlacaPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [ValidarPlacaPage]
})
export class ValidarPlacaPageModule {}
