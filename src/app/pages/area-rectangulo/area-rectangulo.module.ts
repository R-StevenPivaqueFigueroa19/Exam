import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AreaRectanguloPageRoutingModule } from './area-rectangulo-routing.module';

import { AreaRectanguloPage } from './area-rectangulo.page';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AreaRectanguloPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [AreaRectanguloPage]
})
export class AreaRectanguloPageModule {}
