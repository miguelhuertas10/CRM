import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RenovacionSedePageRoutingModule } from './renovacion-sede-routing.module';

import { RenovacionSedePage } from './renovacion-sede.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RenovacionSedePageRoutingModule,
    ReactiveFormsModule,
    NgxDatatableModule
  ],
  declarations: [RenovacionSedePage]
})
export class RenovacionSedePageModule {}
