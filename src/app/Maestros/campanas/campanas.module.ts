import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CampanasPageRoutingModule } from './campanas-routing.module';

import { CampanasPage } from './campanas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CampanasPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [CampanasPage]
})
export class CampanasPageModule {}
