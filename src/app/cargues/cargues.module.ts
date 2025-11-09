import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CarguesPageRoutingModule } from './cargues-routing.module';

import { CarguesPage } from './cargues.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CarguesPageRoutingModule
  ],
  declarations: [CarguesPage]
})
export class CarguesPageModule {}
