import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CargueResultadosPage } from './cargue-resultados.page';

const routes: Routes = [
  {
    path: '',
    component: CargueResultadosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CargueResultadosPageRoutingModule {}
