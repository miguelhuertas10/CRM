import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CargueTiposPageRoutingModule } from './cargue-tipos-routing.module';

import { CargueTiposPage } from './cargue-tipos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CargueTiposPageRoutingModule
  ],
  declarations: [CargueTiposPage]
})
export class CargueTiposPageModule {}
