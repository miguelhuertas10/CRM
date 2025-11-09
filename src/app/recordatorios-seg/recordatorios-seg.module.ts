import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RecordatoriosSegPageRoutingModule } from './recordatorios-seg-routing.module';

import { RecordatoriosSegPage } from './recordatorios-seg.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RecordatoriosSegPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule
  ],
  declarations: [RecordatoriosSegPage]
})
export class RecordatoriosSegPageModule {}
