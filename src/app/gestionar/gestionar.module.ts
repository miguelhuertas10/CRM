import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GestionarPageRoutingModule } from './gestionar-routing.module';

import { GestionarPage } from './gestionar.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GestionarPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule
  ],
  declarations: [GestionarPage]
})
export class GestionarPageModule {}
