import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SolicitudQuejaPageRoutingModule } from './solicitud-queja-routing.module';

import { SolicitudQuejaPage } from './solicitud-queja.page';
import localeEs from '@angular/common/locales/es';
import { AngularSignaturePadModule } from '@almothafar/angular-signature-pad';
import { registerLocaleData } from '@angular/common';
registerLocaleData(localeEs, 'es');

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SolicitudQuejaPageRoutingModule,
    ReactiveFormsModule,
    AngularSignaturePadModule,
  ],
  declarations: [SolicitudQuejaPage],
  providers: [{provide: LOCALE_ID, useValue: 'es'}]
})
export class SolicitudQuejaPageModule {}
