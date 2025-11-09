import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditarCampanaPageRoutingModule } from './editar-campana-routing.module';

import { EditarCampanaPage } from './editar-campana.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditarCampanaPageRoutingModule
  ],
  declarations: [EditarCampanaPage]
})
export class EditarCampanaPageModule {}
