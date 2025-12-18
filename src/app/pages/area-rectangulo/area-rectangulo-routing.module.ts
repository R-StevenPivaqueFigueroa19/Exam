import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AreaRectanguloPage } from './area-rectangulo.page';

const routes: Routes = [
  {
    path: '',
    component: AreaRectanguloPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AreaRectanguloPageRoutingModule {}
