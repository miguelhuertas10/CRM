import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CampanasPage } from './campanas.page';

const routes: Routes = [
  {
    path: '',
    component: CampanasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CampanasPageRoutingModule {}
