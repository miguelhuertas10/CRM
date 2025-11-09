import { Component, OnInit, ViewChild, } from '@angular/core';
import { RestService } from '../rest.service';
import { Router } from '@angular/router';
import { GestionCookiesService } from '../gestion-cookies.service';
import { ColumnMode, DatatableComponent, SelectionType } from '@swimlane/ngx-datatable';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-gestionar',
  templateUrl: './gestionar.page.html',
  styleUrls: ['./gestionar.page.scss'],
})
export class GestionarPage implements OnInit {

  @ViewChild(DatatableComponent) table: DatatableComponent | undefined;

  public filtro: FormGroup | any;

  public dias: any = [];
  public vehiculos: any = [];
  public origenes: any = [];
  public asesores: any = [];
  public acciones: any = [];
  public acompanamiento: any = [];
  //public clientes: any = [];


  public perfil: any = this.coockieService.getPerfil();

  columns = [{ name: 'vehiculo' }, { name: 'accion' }, { prop: 'fecha_vrtm' }, { name: 'campana' }, { name: 'asesor' }, { name: 'resultado' }, { name: 'acompanamiento' }, { name: 'origen' }];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  now = new Date();

  private calendar: any = [{
    asesor: this.coockieService.getUsuario(),
    campana: this.coockieService.getCampana(),
    Ini: this.now.toISOString(),
    FechaFiltro: 'fecha_vrtm'
  }];

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private route: Router, private formBuilder: FormBuilder) { }

  ngOnInit() {
    let fecha = this.now.toISOString();
    // Si es lider muestra todas las placas de la campaña
    if(this.perfil<=3 || this.perfil>=9){
      this.calendar[0].asesor = this.coockieService.getAsesorF()
    }

    if(this.coockieService.getFecha() != ''){
      fecha = this.coockieService.getFecha()
    }

    this.filtro = this.formBuilder.group({
      plac: [this.coockieService.getPlacaF()],
      responsable: [this.calendar[0].asesor],
      fecha: [fecha],
      campana: [this.coockieService.getCampana()],
      FechaFiltro: 'fecha_vrtm',
      origen: [this.coockieService.getOrigen()],
      acompanamiento: [''],
      accion: [''],
      //estado: ["LIKE '%%'"],
      estado: [this.coockieService.getEstado()],
    })

    //this.cargarCalendario({asesor: 1000000, campana: 1, Ini: '2023-10-01'})
    if (this.coockieService.getFiltro()=='1'){
      this.cargarVehiculosFiltro(this.filtro.value)
    }else{
      this.cargarVehiculos(this.calendar[0])
    }
    this.cargarCalendario(this.calendar[0])
    this.cargarAsesores(this.calendar[0])
    this.cargarOrigenes()
    this.cargarAcciones({'clase': '='})
    this.cargarAcompanamiento()
  }

  setOpen(isOpen: boolean, data: any) {
    this.coockieService.setPlaca(data.selected[0].vehiculo)
    this.route.navigate(['gestion']);
  }

  buscar(){
    this.coockieService.setFiltro(1)
    this.coockieService.setPlacaF(this.filtro.value.plac)
    this.coockieService.setAsesorF(this.filtro.value.responsable)
    this.coockieService.setOrigen(this.filtro.value.origen)
    this.coockieService.setFecha(this.filtro.value.fecha)
    if (this.filtro.value.estado == ''){
      this.filtro.value.estado = "LIKE '%%'";
      this.coockieService.setEstado("LIKE '%%'")
    }else{
      this.coockieService.setEstado(this.filtro.value.estado)
    }

    //console.log(this.filtro.value)
    this.cargarVehiculosFiltro(this.filtro.value)
    this.cargarCalendario(this.filtro.value)
  }

  borrar(){
    let fecha = this.now.toISOString();

    this.coockieService.setFiltro(0)
    this.coockieService.setPlacaF('')
    this.coockieService.setAsesorF('')
    this.coockieService.setOrigen('')
    this.coockieService.setFecha(fecha)
    this.coockieService.setEstado("LIKE '%%'")

    this.filtro = this.formBuilder.group({
      plac: [this.coockieService.getPlacaF()],
      responsable: [this.calendar[0].asesor],
      fecha: [fecha],
      campana: [this.coockieService.getCampana()],
      FechaFiltro: 'fecha_vrtm',
      origen: [this.coockieService.getOrigen()],
      //estado: ["LIKE '%%'"],
      estado: [this.coockieService.getEstado()],
    })

    //console.log(this.filtro.value)
    this.cargarVehiculosFiltro(this.filtro.value)
    this.cargarCalendario(this.filtro.value)
  }

  public cargarVehiculos(data: any) {
    console.log(data);
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      this.vehiculos = respuesta
      console.log(this.vehiculos)
    })
  }

  public cargarCalendario(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Calendario.php", data).subscribe( respuesta => {
      this.dias = respuesta
      //console.log(data)
    })
  }

  public cargarAsesores(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", data).subscribe( respuesta => {
      this.asesores = respuesta
    })
  }

  public cargarVehiculosFiltro(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      this.vehiculos = respuesta
      if(this.vehiculos.mensaje){
        alert(this.vehiculos.mensaje)
      }
    })
  }

  public cargarOrigenes() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Origenes.php").subscribe( respuesta => {
      this.origenes = respuesta
      //console.log(respuesta)
    })
  }

  public cargarAcompanamiento() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Acompanamiento.php").subscribe( respuesta => {
      this.acompanamiento = respuesta
      //console.log(respuesta)
    })
  }

  public cargarAcciones(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Acciones.php", data).subscribe( respuesta => {
      this.acciones = respuesta
    })
  }
}
