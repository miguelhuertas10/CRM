import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RecordatoriosSegPage } from './recordatorios-seg.page';

const routes: Routes = [
  {
    path: '',
    component: RecordatoriosSegPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RecordatoriosSegPageRoutingModule {}
