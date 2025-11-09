import { Component, OnInit } from '@angular/core';
import { RestService } from '../rest.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';

@Component({
  selector: 'app-crear-vehiculo',
  templateUrl: './crear-vehiculo.page.html',
  styleUrls: ['./crear-vehiculo.page.scss'],
})
export class CrearVehiculoPage implements OnInit {

  public vehiculo: FormGroup | any;

  public servicios: any = [];
  public vehiculos: any = [];
  public sedes: any = [];

  public asesor: any = this.coockieService.getUsuario();
  public campana: any = this.coockieService.getCampana();

  constructor(private restService: RestService, private formBuilder: FormBuilder, private coockieService: GestionCookiesService) { }

  ngOnInit() {
    this.cargarServicios()
    this.cargarVehiculos()
    this.cargarSedes()
    let now = new Date();

    this.vehiculo = this.formBuilder.group({
      placa: ['', Validators.required],
      marca: [''],
      servicio: ['', Validators.required],
      vehiculo: ['', Validators.required],
      cilindraje: [''],
      linea: [''],
      clase: [''],
      color: [''],
      modelo: [''],
      fecha_matr: [now.toISOString()],
      fecha_vrtm: [now.toISOString(), Validators.required],
      sede: ['', Validators.required],
      campana: [this.campana],
      asesor: [this.asesor],
      acompanamiento: [''],
      //sede: [''],

      cedula: ['', Validators.required],
      nombre: ['', Validators.required],
      celular1: ['', Validators.required],
      celular2: [''],
      email: [''],
    })
  }

  enviar(){
    this.crearVehiculo(this.vehiculo.value);
  }

  public cargarServicios() {
    this.restService.get("http://localhost/CRMYABack/Maestros/TipoServicio.php").subscribe( respuesta => {
      this.servicios = respuesta;
      //console.log(respuesta)
    })
  }

  public cargarSedes() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Sedes.php").subscribe( respuesta => {
      this.sedes = respuesta;
      //console.log(respuesta)
    })
  }

  public cargarVehiculos() {
    this.restService.get("http://localhost/CRMYABack/Maestros/TipoVehiculo.php").subscribe( respuesta => {
      this.vehiculos = respuesta;
      //console.log(respuesta)
    })
  }

  public crearVehiculo(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      let dato: any = respuesta
      alert(dato.mensaje)
      window.location.reload()
      //alert("Creado con exito")
      //window.location.reload()
    })
  }
}
