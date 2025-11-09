import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { GestionCookiesService } from '../gestion-cookies.service';
import { RestService } from '../rest.service';
import { ColumnMode, DatatableComponent, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'app-pendientes',
  templateUrl: './pendientes.page.html',
  styleUrls: ['./pendientes.page.scss'],
})
export class PendientesPage implements OnInit {

  @ViewChild(DatatableComponent) table: DatatableComponent | undefined;

  public vehiculos: any = [];
  public asesores: any = [];

  public filtro: FormGroup | any;

  public perfil: any = this.coockieService.getPerfil();

  private calendar: any = [{
    asesor: this.coockieService.getUsuario(),
    campana: this.coockieService.getCampana(),
  }];

  columns = [{ name: 'vehiculo' }, { name: 'accion' }, { name: 'cliente' }, { name: 'nombre' }, { prop: 'fecha_gestion' }, { name: 'celular1' }, { name: 'campana' }, { name: 'asesor' }, { name: 'resultado' }, { name: 'acompanamiento' }];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private route: Router, private formBuilder: FormBuilder) { }

  ngOnInit() {
    if(this.perfil<=3){
      this.calendar[0].asesor = ''
    }

    this.cargarVehiculos(this.calendar[0])
    this.cargarAsesores(this.calendar[0])

    this.filtro = this.formBuilder.group({
      asesor: [''],
      campana: [this.coockieService.getCampana()],
    })
  }

  setOpen(isOpen: boolean, data: any) {
    this.coockieService.setPlaca(data.selected[0].vehiculo)
    this.route.navigate(['gestion']);
  }

  buscar(){
    this.cargarVehiculos(this.filtro.value)
    //this.cargarCalendario(this.filtro.value)
  }

  public cargarAsesores(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", data).subscribe( respuesta => {
      this.asesores = respuesta
    })
  }

  public cargarVehiculos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      console.log(respuesta)
      this.vehiculos = respuesta
      if(this.vehiculos.mensaje){
        alert(this.vehiculos.mensaje)
      }
    })
  }
}
