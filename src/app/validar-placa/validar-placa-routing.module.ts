import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ValidarPlacaPage } from './validar-placa.page';

const routes: Routes = [
  {
    path: '',
    component: ValidarPlacaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ValidarPlacaPageRoutingModule {}
