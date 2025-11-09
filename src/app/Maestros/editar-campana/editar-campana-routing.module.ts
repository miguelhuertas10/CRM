import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditarCampanaPage } from './editar-campana.page';

const routes: Routes = [
  {
    path: '',
    component: EditarCampanaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditarCampanaPageRoutingModule {}
