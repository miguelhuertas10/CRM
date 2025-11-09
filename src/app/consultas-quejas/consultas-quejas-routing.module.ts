import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConsultasQuejasPage } from './consultas-quejas.page';

const routes: Routes = [
  {
    path: '',
    component: ConsultasQuejasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ConsultasQuejasPageRoutingModule {}
