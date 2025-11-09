import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CargueMarketingPageRoutingModule } from './cargue-marketing-routing.module';

import { CargueMarketingPage } from './cargue-marketing.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CargueMarketingPageRoutingModule
  ],
  declarations: [CargueMarketingPage]
})
export class CargueMarketingPageModule {}
