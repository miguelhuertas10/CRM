import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SelectCampanaPage } from './select-campana.page';

const routes: Routes = [
  {
    path: '',
    component: SelectCampanaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SelectCampanaPageRoutingModule {}
