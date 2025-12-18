import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'area-rectangulo',
    pathMatch: 'full'
  },
  {
    path: 'area-rectangulo',
    loadChildren: () => import('./pages/area-rectangulo/area-rectangulo.module').then(m => m.AreaRectanguloPageModule)
  }
];


@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
