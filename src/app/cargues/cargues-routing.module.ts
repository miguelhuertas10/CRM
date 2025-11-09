import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CarguesPage } from './cargues.page';

const routes: Routes = [
  {
    path: '',
    component: CarguesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CarguesPageRoutingModule {}
