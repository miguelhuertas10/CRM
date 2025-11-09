import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';
import { NavigationEnd, Router } from '@angular/router';
import { ColumnMode, DatatableComponent, SelectionType } from '@swimlane/ngx-datatable';

@Component({
  selector: 'app-gestion-pqrs',
  templateUrl: './gestion-pqrs.page.html',
  styleUrls: ['./gestion-pqrs.page.scss'],
})
export class GestionPqrsPage implements OnInit {

  @ViewChild(DatatableComponent) table: DatatableComponent | undefined;

  public filtro: FormGroup | any;

  isModalOpen = false;
  public quejas: any = [];
  public sedes: any = [];
  now = new Date();

  columns = [{ name: 'id' }, { name: 'placa' }, { name: 'recurso' }, { name: 'sede' }, { prop: 'nombre' }, { prop: 'celular' }, { prop: 'fecha' }];
  ColumnMode = ColumnMode;
  SelectionType = SelectionType;

  public alertButtons = [
    {
      text: 'OK',
      role: 'confirm',
      handler: () => {
        console.log('Alert confirmed');
        window.location.reload()
      },
    },
  ];

  setResult(ev: any) {
    console.log(`Dismissed with role: ${ev.detail.role}`);
  }

  constructor(private restService: RestService, private formBuilder: FormBuilder, private coockieService: GestionCookiesService, private route: Router ) { }

  ngOnInit() {
    let fecha = this.now.toISOString();

    this.cargarSedes();

    this.filtro = this.formBuilder.group({
      placa: [''],
      fecha: [],
      sede: [''],
      estado: ['0']
    })

    this.cargarQuejas(this.filtro.value);
  }

  buscar(){
    this.cargarQuejas(this.filtro.value);
  }

  borrar(){

  }

  setOpen(isOpen: boolean, data: any) {
    //console.log(data)
    this.coockieService.setPlaca(data.selected[0].placa)
    this.route.navigate(['quejas']);
  }

  handleRefresh(event: any) {
    window.location.reload()
  }

  public cargarQuejas(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Pqrs.php", data).subscribe( respuesta => {
      this.quejas = respuesta
      console.log(respuesta)
    })
  }

  public cargarSedes() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Sedes.php").subscribe( respuesta => {
      this.sedes = respuesta;
      //console.log(respuesta)
    })
  }
}
