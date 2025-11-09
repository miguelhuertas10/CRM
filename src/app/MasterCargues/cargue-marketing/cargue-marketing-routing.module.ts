import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CargueMarketingPage } from './cargue-marketing.page';

const routes: Routes = [
  {
    path: '',
    component: CargueMarketingPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CargueMarketingPageRoutingModule {}
