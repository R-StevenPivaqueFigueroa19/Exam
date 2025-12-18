import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Rectangulo } from '../../models/rectangulo.model';

@Component({
  selector: 'app-area-rectangulo',
  templateUrl: './area-rectangulo.page.html',
  styleUrls: ['./area-rectangulo.page.scss'],
  standalone: false
})
export class AreaRectanguloPage implements OnInit {

  rectanguloForm: FormGroup;
  resultado: number | null = null;

  constructor(private fb: FormBuilder) {
    this.rectanguloForm = this.fb.group({
      base: ['', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]+)?$')]],
      altura: ['', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]+)?$')]],
    });
  }

  ngOnInit() {}

  calcularArea() {
    if (this.rectanguloForm.valid) {
      const base = parseFloat(this.rectanguloForm.value.base);
      const altura = parseFloat(this.rectanguloForm.value.altura);
      const rectangulo = new Rectangulo(base, altura);
      this.resultado = rectangulo.calcularArea();
    } else {
      this.resultado = null;
      alert('Por favor ingrese valores numéricos válidos.');
    }
  }
}
