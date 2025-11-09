import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MasivosPage } from './masivos.page';

const routes: Routes = [
  {
    path: '',
    component: MasivosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MasivosPageRoutingModule {}
