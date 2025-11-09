import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CargueTiposPage } from './cargue-tipos.page';

const routes: Routes = [
  {
    path: '',
    component: CargueTiposPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CargueTiposPageRoutingModule {}
