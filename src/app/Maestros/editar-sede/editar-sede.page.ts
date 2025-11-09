import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { IonModal } from '@ionic/angular';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-editar-sede',
  templateUrl: './editar-sede.page.html',
  styleUrls: ['./editar-sede.page.scss'],
})
export class EditarSedePage implements OnInit {

  @ViewChild(IonModal) modal: IonModal | any;
  isModalOpen = false;

  public sedes: any = [];
  public editar: FormGroup | any;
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

  constructor(private restService: RestService, private formBuilder: FormBuilder, private route: Router) { }

  ngOnInit() {
    this.cargarSedes();

    this.route.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (this.route.url!= '/editar-sede') {
          setTimeout(() => {
            window.location.reload();
          }, 500); 
        }
      }
    });

  }

  generarform(dato: any){
    //console.log(dato);

    this.editar = this.formBuilder.group({
      id: [dato.id],
      sede: [dato.sede],
    })


  }

  setOpen(isOpen: boolean,dato: any) {
    this.generarform(dato)
    this.isModalOpen = isOpen;
  }
  handleRefresh(event: any) {
    window.location.reload()
  }


  confirm(){
    this.isModalOpen = false
  }

  actualizar(){
    this.actualizarSedes(this.editar.value);
  }

  public cargarSedes() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Sedes.php").subscribe( respuesta => {
      this.sedes = respuesta;
      //console.log(respuesta)
    })
  }

  public actualizarSedes(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Sedes.php",datos ).subscribe( respuesta => {
 
    })
  }

}
