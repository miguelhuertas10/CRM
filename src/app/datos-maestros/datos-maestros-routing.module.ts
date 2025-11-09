import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DatosMaestrosPage } from './datos-maestros.page';

const routes: Routes = [
  {
    path: '',
    component: DatosMaestrosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DatosMaestrosPageRoutingModule {}
