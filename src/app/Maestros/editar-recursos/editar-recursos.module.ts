import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditarRecursosPageRoutingModule } from './editar-recursos-routing.module';

import { EditarRecursosPage } from './editar-recursos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditarRecursosPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [EditarRecursosPage]
})
export class EditarRecursosPageModule {}
