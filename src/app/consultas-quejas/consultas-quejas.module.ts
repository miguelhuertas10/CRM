import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConsultasQuejasPageRoutingModule } from './consultas-quejas-routing.module';

import { ConsultasQuejasPage } from './consultas-quejas.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConsultasQuejasPageRoutingModule,
    NgxDatatableModule
  ],
  declarations: [ConsultasQuejasPage]
})
export class ConsultasQuejasPageModule {}
