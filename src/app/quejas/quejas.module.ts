import { LOCALE_ID, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { QuejasPageRoutingModule } from './quejas-routing.module';

import { QuejasPage } from './quejas.page';
import localeEs from '@angular/common/locales/es';
import { registerLocaleData } from '@angular/common';
registerLocaleData(localeEs, 'es');

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    QuejasPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [QuejasPage],
  providers: [{provide: LOCALE_ID, useValue: 'es'}]
})
export class QuejasPageModule {}
