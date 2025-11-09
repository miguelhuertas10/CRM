import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditarClasificacionPage } from './editar-clasificacion.page';

const routes: Routes = [
  {
    path: '',
    component: EditarClasificacionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditarClasificacionPageRoutingModule {}
