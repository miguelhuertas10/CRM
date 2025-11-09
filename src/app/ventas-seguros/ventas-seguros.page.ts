import { Component, OnInit } from '@angular/core';
import { RestService } from '../rest.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';

@Component({
  selector: 'app-ventas-seguros',
  templateUrl: './ventas-seguros.page.html',
  styleUrls: ['./ventas-seguros.page.scss'],
})
export class VentasSegurosPage implements OnInit {

  public seguro: FormGroup | any;

  public aseguradora: any = [];

  constructor(private restService: RestService, private formBuilder: FormBuilder, private coockieService: GestionCookiesService) { }

  ngOnInit() {
    let now = new Date();
    this.cargarAseguradoras()

    this.seguro = this.formBuilder.group({
      cedula: ['', Validators.required],
      nombre: ['', Validators.required],
      placa: ['', Validators.required],
      aseguradora: [''],
      vigencia: [now.toISOString()],
      fecha: [''],
      prima: [''],
      asesor: [this.coockieService.getUsuario()],
      comision: [''],
      comprobante: [''],
    })
  }

  enviar(){
    let now = new Date();

    this.seguro.value.fecha = now.toISOString();
    //console.log(this.seguro.value)
    this.cargarSeguro(this.seguro.value)
  }

  public cargarAseguradoras() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Aseguradora.php").subscribe( respuesta => {
      this.aseguradora = respuesta;
      //console.log(this.aseguradora)
    })
  }

  public cargarSeguro(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Seguros.php", data).subscribe( respuesta => {
    })
  }
}
