import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditarClasificacionPageRoutingModule } from './editar-clasificacion-routing.module';

import { EditarClasificacionPage } from './editar-clasificacion.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditarClasificacionPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [EditarClasificacionPage]
})
export class EditarClasificacionPageModule {}
