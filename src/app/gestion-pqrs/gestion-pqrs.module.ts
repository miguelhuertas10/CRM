import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GestionPqrsPageRoutingModule } from './gestion-pqrs-routing.module';

import { GestionPqrsPage } from './gestion-pqrs.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GestionPqrsPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule
  ],
  declarations: [GestionPqrsPage]
})
export class GestionPqrsPageModule {}
