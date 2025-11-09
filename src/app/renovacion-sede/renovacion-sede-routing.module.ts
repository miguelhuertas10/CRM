import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RenovacionSedePage } from './renovacion-sede.page';

const routes: Routes = [
  {
    path: '',
    component: RenovacionSedePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RenovacionSedePageRoutingModule {}
