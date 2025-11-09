import { Component, OnInit, ViewChild } from '@angular/core';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';
import { ColumnMode, DatatableComponent, SelectionType } from '@swimlane/ngx-datatable';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-recordatorios-seg',
  templateUrl: './recordatorios-seg.page.html',
  styleUrls: ['./recordatorios-seg.page.scss'],
})
export class RecordatoriosSegPage implements OnInit {

  @ViewChild(DatatableComponent) table: DatatableComponent | undefined;

  public vehiculos: any = [];

  public filtro: FormGroup | any;

  columns = [{ name: 'vehiculo' }, { name: 'accion' }, { name: 'nombre' }, { prop: 'fecha_revi' }, { prop: 'fecha_recordatorio' }, { name: 'sede' }, { name: 'asesor' }];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private route: Router, private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.filtro = this.formBuilder.group({
      sede: [this.coockieService.getCampana()],
      tipoRec: ['No programado'],
    })

    this.cargarDatos(this.filtro.value)
  }

  setOpen(isOpen: boolean, data: any) {
    this.coockieService.setPlaca(data.selected[0].vehiculo)
    this.route.navigate(['gestion-seguros']);
  }

  buscar(){
    this.cargarDatos(this.filtro.value)
  }

  public cargarDatos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      let dato: any = respuesta
      //console.log(respuesta)
      this.vehiculos = dato.vehiculos
      console.log(this.vehiculos)
    })
  }

}
