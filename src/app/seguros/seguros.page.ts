import { Component, OnInit, ViewChild } from '@angular/core';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ColumnMode, DatatableComponent, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'app-seguros',
  templateUrl: './seguros.page.html',
  styleUrls: ['./seguros.page.scss'],
})
export class SegurosPage implements OnInit {

  @ViewChild(DatatableComponent) table: DatatableComponent | undefined;

  public filtro: FormGroup | any;

  public vehiculos: any = [];
  public perfil: any = this.coockieService.getPerfil();

  columns = [{ name: 'vehiculo' }, { name: 'accion' }, { name: 'nombre' }, { prop: 'fecha_revi' }, { name: 'sede' }];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  now = new Date();

  private calendar: any = [{
    asesor: '',
    campana: this.coockieService.getCampana(),
    Ini: this.now.toISOString(),
    FechaFiltro: 'fecha_revi'
  }];

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private route: Router, private formBuilder: FormBuilder) { }

  ngOnInit() {
    if(this.perfil<=3){
      this.calendar[0].asesor = ''
    }

    this.cargarVehiculos(this.calendar[0])

    this.filtro = this.formBuilder.group({
      plac: [''],
      responsable: [this.calendar[0].asesor],
      fecha: [this.now.toISOString()],
      campana: [this.coockieService.getCampana()],
      FechaFiltro: 'fecha_revi'
    })

    setTimeout(() => {
      // window.location.reload();
    }, 60000);
  }

  setOpen(isOpen: boolean, data: any) {
    this.coockieService.setPlaca(data.selected[0].vehiculo)
    this.route.navigate(['gestion-seguros']);
  }

  buscar(){
    console.log(this.filtro.value)
    this.cargarVehiculosFiltro(this.filtro.value)
  }

  public cargarVehiculos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      this.vehiculos = respuesta
      //console.log(data)
    })
  }

  public cargarVehiculosFiltro(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      //console.log(respuesta)
      this.vehiculos = respuesta
      if(this.vehiculos.mensaje){
        alert(this.vehiculos.mensaje)
      }
    })
  }
}
