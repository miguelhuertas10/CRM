import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CargueCampanaPageRoutingModule } from './cargue-campana-routing.module';

import { CargueCampanaPage } from './cargue-campana.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CargueCampanaPageRoutingModule
  ],
  declarations: [CargueCampanaPage]
})
export class CargueCampanaPageModule {}
