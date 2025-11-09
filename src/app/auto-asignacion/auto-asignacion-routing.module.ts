import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AutoAsignacionPage } from './auto-asignacion.page';

const routes: Routes = [
  {
    path: '',
    component: AutoAsignacionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AutoAsignacionPageRoutingModule {}
