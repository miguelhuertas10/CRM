import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CargueResultadosPageRoutingModule } from './cargue-resultados-routing.module';

import { CargueResultadosPage } from './cargue-resultados.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CargueResultadosPageRoutingModule
  ],
  declarations: [CargueResultadosPage]
})
export class CargueResultadosPageModule {}
