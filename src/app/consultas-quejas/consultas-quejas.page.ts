import { Component, OnInit, ViewChild } from '@angular/core';
import { DatatableComponent, ColumnMode,  SelectionType } from '@swimlane/ngx-datatable';
import { RestService } from '../rest.service';
import { FormBuilder } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-consultas-quejas',
  templateUrl: './consultas-quejas.page.html',
  styleUrls: ['./consultas-quejas.page.scss'],
})
export class ConsultasQuejasPage implements OnInit {

  @ViewChild(DatatableComponent) table: DatatableComponent | undefined;

  public quejas: any = [];
  public departamentos: any = [];
  public usuario: any = '';
  public requerimientos: any = [];

  columns = [{ prop: 'id' }, { prop: 'recurso' }, { prop: 'sede' }, { prop: 'nombre' }, { prop: 'documento' }, { prop: 'telefono' }, { prop: 'placa' }, { prop: 'fecha' }];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private route: Router) { }

  ngOnInit() {
    this.cargarQuejas();

  }
  
  handleRefresh(event: any) {
    window.location.reload()
  }

  setOpen(dato: any){
    this.coockieService.setPlaca(dato.selected[0].placa)
    this.route.navigate(['gestion-pqrs']);
    //console.log(dato.selected[0].placa)
  }

  public cargarQuejas() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Pqrs.php").subscribe( respuesta => {
      this.quejas = respuesta;
      console.log(respuesta)
    })
  }

}
