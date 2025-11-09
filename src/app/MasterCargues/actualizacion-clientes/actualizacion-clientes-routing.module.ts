import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ActualizacionClientesPage } from './actualizacion-clientes.page';

const routes: Routes = [
  {
    path: '',
    component: ActualizacionClientesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ActualizacionClientesPageRoutingModule {}
