import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VentasSegurosPage } from './ventas-seguros.page';

const routes: Routes = [
  {
    path: '',
    component: VentasSegurosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VentasSegurosPageRoutingModule {}
