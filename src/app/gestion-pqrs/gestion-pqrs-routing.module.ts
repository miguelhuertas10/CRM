import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GestionPqrsPage } from './gestion-pqrs.page';

const routes: Routes = [
  {
    path: '',
    component: GestionPqrsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GestionPqrsPageRoutingModule {}
