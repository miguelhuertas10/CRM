import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CargueVehiculosPage } from './cargue-vehiculos.page';

const routes: Routes = [
  {
    path: '',
    component: CargueVehiculosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CargueVehiculosPageRoutingModule {}
