import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SelectCampanaPageRoutingModule } from './select-campana-routing.module';

import { SelectCampanaPage } from './select-campana.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelectCampanaPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [SelectCampanaPage]
})
export class SelectCampanaPageModule {}
