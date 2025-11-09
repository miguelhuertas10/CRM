import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';
import { RestService } from '../rest.service';
import { IonModal } from '@ionic/angular';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-gestion-seguros',
  templateUrl: './gestion-seguros.page.html',
  styleUrls: ['./gestion-seguros.page.scss'],
})
export class GestionSegurosPage implements OnInit {
  @ViewChild(IonModal) modal: IonModal | any;

  isModalOpen = false;
  isModalOpenC = false;

  public placa: any = this.coockieService.getPlaca();
  public val: any;
  public vehiculos: any = [];
  public clientes: any = [];
  public gestiones: any = [];
  // public negociaciones: any = [];
  public tipos: any = [];
  public acciones: any = [];

  public gestion: FormGroup | any;
  public cliente: FormGroup | any;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private formBuilder: FormBuilder, private route: Router) { }

  ngOnInit() {
    this.cargarDatos({'placa': this.placa})
    //this.cargarAcciones({'clase': '<>'})
    this.cargarTipos()
    this.route.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (this.route.url!= '/gestion-seguros') {
          setTimeout(() => {
            window.location.reload();
          }, 500); 
        }
      }
    });
  }

  generarform(){
    let now = new Date();

    this.gestion = this.formBuilder.group({
      vehiculo: [this.placa],
      cliente: [''],
      fecha_gestion: [''],
      usuario: [this.coockieService.getUsuario()],
      servicio: [this.vehiculos[0].idservicio],
      tvehiculo: [this.vehiculos[0].idvehiculo],
      accionSeg: [''],
      observacion: [''],
      tipoSeg: [''],
      valor: [''],
      fecha_negociacion: [],
    })
  }

  generarformC(){
    this.cliente = this.formBuilder.group({
      cedula: [''],
      cliente: [''],
      celular1: [''],
      celular2: [''],
      email: [''],
      placa: [this.placa]
    })
  }

  valreq(){
    //console.log("Hola")
    this.cargarAcciones(this.gestion.value)
    this.val = true
  }

  setOpen(isOpen: boolean) {
    this.generarform()

    this.isModalOpen = isOpen;
  }

  setOpenC(isOpen: boolean) {
    this.generarformC()

    this.isModalOpenC = isOpen;
  }

  confirm(){
    this.isModalOpen = false
    this.isModalOpenC = false
  }

  enviar(){
    let now = new Date();
    this.isModalOpen = false

     this.gestion.value.fecha_gestion = now

    console.log(this.gestion.value)
    this.cargarGestion(this.gestion.value)
  }

  crear(){
    console.log(this.cliente.value)

    this.cargarClientes(this.cliente.value)
  }

  public cargarDatos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      let dato: any = respuesta
      console.log(respuesta)
      this.vehiculos = dato.vehiculos
      this.clientes = dato.clientes
      this.gestiones = dato.gestiones
      // this.negociaciones = dato.negociaciones
    })
  }

  public cargarTipos() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Acciones.php").subscribe( respuesta => {
      this.tipos = respuesta
      //console.log(respuesta)
    })
  }

  public cargarAcciones(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Acciones.php", data).subscribe( respuesta => {
      this.acciones = respuesta
      //console.log(respuesta)
    })
  }

  public cargarGestion(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Gestion.php", data).subscribe( respuesta => {
      window.location.reload()
    })
  }

  public cargarClientes(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Clientes.php", data).subscribe( respuesta => {
      window.location.reload()
    })
  }
}
