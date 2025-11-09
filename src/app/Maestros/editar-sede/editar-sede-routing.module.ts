import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditarSedePage } from './editar-sede.page';

const routes: Routes = [
  {
    path: '',
    component: EditarSedePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditarSedePageRoutingModule {}
