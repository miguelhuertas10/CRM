import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditarPerfilesPageRoutingModule } from './editar-perfiles-routing.module';

import { EditarPerfilesPage } from './editar-perfiles.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditarPerfilesPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [EditarPerfilesPage]
})
export class EditarPerfilesPageModule {}
