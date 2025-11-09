import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MasivosPageRoutingModule } from './masivos-routing.module';

import { MasivosPage } from './masivos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MasivosPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [MasivosPage]
})
export class MasivosPageModule {}
