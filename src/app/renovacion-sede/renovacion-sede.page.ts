import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { GestionCookiesService } from '../gestion-cookies.service';
import { RestService } from '../rest.service';
import { ColumnMode, DatatableComponent, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'app-renovacion-sede',
  templateUrl: './renovacion-sede.page.html',
  styleUrls: ['./renovacion-sede.page.scss'],
})
export class RenovacionSedePage implements OnInit {

  @ViewChild(DatatableComponent) table: DatatableComponent | undefined;

  public filtro: FormGroup | any;

  public vehiculos: any = [];
  public asesores: any = [];
  public acciones: any = [];
  public acompanamiento: any = [];
  public campanas: any = [];

  public perfil: any = this.coockieService.getPerfil();

  columns = [{ name: 'vehiculo' }, { name: 'accion' }, { prop: 'fecha_vrtm' }, { name: 'campana' }, { name: 'asesor' }, { name: 'resultado' }, { name: 'acompanamiento' }, { name: 'origen' }];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;
  now = new Date();

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private route: Router, private formBuilder: FormBuilder) { }

  ngOnInit() {
    let fecha = this.now.toISOString();

    this.filtro = this.formBuilder.group({
      placaf: [this.coockieService.getPlacaF()],
      responsableS: [''],
      fecha: [fecha],
      sede: [this.coockieService.getCampana()],
      acompanamiento: [''],
      accion: [''],
      estado: [this.coockieService.getEstado()],
      canal: ['']
    })

    this.cargarAsesores({campana: this.coockieService.getCampana()})
    this.cargarAcciones({'clase': '='})
    this.cargarAcompanamiento()
    this.cargarVehiculosFiltro(this.filtro.value)
    this.cargarCampanas()
  }

  setOpen(isOpen: boolean, data: any) {
    this.coockieService.setPlaca(data.selected[0].vehiculo)
    this.route.navigate(['gestion']);
  }

  buscar(){
    this.coockieService.setFiltro(1)
    this.coockieService.setPlacaF(this.filtro.value.placaf)
    this.coockieService.setAsesorF(this.filtro.value.responsableS)
    this.coockieService.setFecha(this.filtro.value.fecha)
    if (this.filtro.value.estado == ''){
      this.filtro.value.estado = "LIKE '%%'";
      this.coockieService.setEstado("LIKE '%%'")
    }else{
      this.coockieService.setEstado(this.filtro.value.estado)
    }

    //console.log(this.filtro.value)
    this.cargarVehiculosFiltro(this.filtro.value)
  }

  borrar(){
    this.coockieService.setFiltro(0)
    this.coockieService.setPlacaF('')
    this.coockieService.setAsesorF('')
    this.coockieService.setFecha(this.now.toISOString())
    this.coockieService.setEstado("LIKE '%%'")

    this.filtro = this.formBuilder.group({
      placaf: [this.coockieService.getPlacaF()],
      responsableS: [""],
      fecha: [this.now.toISOString()],
      sede: [this.coockieService.getCampana()],
      estado: [this.coockieService.getEstado()],
      acompanamiento: [''],
      accion: [''],
    })

    //console.log(this.filtro.value)
    this.cargarVehiculosFiltro(this.filtro.value)
  }

  public cargarVehiculosFiltro(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      this.vehiculos = respuesta
      if(this.vehiculos.mensaje){
        alert(this.vehiculos.mensaje)
      }
    })
  }

  public cargarAsesores(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", data).subscribe( respuesta => {
      this.asesores = respuesta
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

  public cargarCampanas() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Campanas.php").subscribe( respuesta => {
      this.campanas = respuesta
      console.log(respuesta)
    })
  }
}
