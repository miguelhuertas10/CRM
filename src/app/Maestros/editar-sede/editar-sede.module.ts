import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditarSedePageRoutingModule } from './editar-sede-routing.module';

import { EditarSedePage } from './editar-sede.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditarSedePageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [EditarSedePage]
})
export class EditarSedePageModule {}
