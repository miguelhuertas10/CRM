import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SegurosPageRoutingModule } from './seguros-routing.module';

import { SegurosPage } from './seguros.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SegurosPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule
  ],
  declarations: [SegurosPage]
})
export class SegurosPageModule {}
