import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CargarContactosPage } from './cargar-contactos.page';

const routes: Routes = [
  {
    path: '',
    component: CargarContactosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CargarContactosPageRoutingModule {}
