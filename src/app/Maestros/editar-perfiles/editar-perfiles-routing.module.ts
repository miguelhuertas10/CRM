import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditarPerfilesPage } from './editar-perfiles.page';

const routes: Routes = [
  {
    path: '',
    component: EditarPerfilesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditarPerfilesPageRoutingModule {}
