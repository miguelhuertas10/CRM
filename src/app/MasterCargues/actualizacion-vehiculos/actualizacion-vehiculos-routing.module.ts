import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ActualizacionVehiculosPage } from './actualizacion-vehiculos.page';

const routes: Routes = [
  {
    path: '',
    component: ActualizacionVehiculosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ActualizacionVehiculosPageRoutingModule {}
