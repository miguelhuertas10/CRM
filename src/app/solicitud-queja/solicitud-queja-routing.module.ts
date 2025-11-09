import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SolicitudQuejaPage } from './solicitud-queja.page';

const routes: Routes = [
  {
    path: '',
    component: SolicitudQuejaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SolicitudQuejaPageRoutingModule {}
