import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';
import { RestService } from '../rest.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-validar-placa',
  templateUrl: './validar-placa.page.html',
  styleUrls: ['./validar-placa.page.scss'],
})
export class ValidarPlacaPage implements OnInit {

  public consulta: FormGroup | any;

  public vehiculos: any = [];

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private formBuilder: FormBuilder, private route: Router) { }

  ngOnInit() {
    this.consulta = this.formBuilder.group({
      placa: [''],
    });
  }

  consultar() {
    this.cargarDatos(this.consulta.value);
    console.log(this.consulta.value);
  }

  setOpen(data: any) {
    this.coockieService.setPlaca(data)
    this.route.navigate(['gestion']);
  }

  public cargarDatos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      let dato: any = respuesta
      console.log(respuesta)
      this.vehiculos = dato.vehiculos
      // this.clientes = dato.clientes
      // this.gestiones = dato.gestiones
      // this.negociaciones = dato.negociaciones
    })
  }

}
