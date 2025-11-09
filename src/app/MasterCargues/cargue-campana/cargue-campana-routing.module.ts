import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CargueCampanaPage } from './cargue-campana.page';

const routes: Routes = [
  {
    path: '',
    component: CargueCampanaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CargueCampanaPageRoutingModule {}
