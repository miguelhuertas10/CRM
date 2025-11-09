import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditarRecursosPage } from './editar-recursos.page';

const routes: Routes = [
  {
    path: '',
    component: EditarRecursosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditarRecursosPageRoutingModule {}
