import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { IonModal } from '@ionic/angular';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-editar-clasificacion',
  templateUrl: './editar-clasificacion.page.html',
  styleUrls: ['./editar-clasificacion.page.scss'],
})
export class EditarClasificacionPage implements OnInit {

  @ViewChild(IonModal) modal: IonModal | any;
  isModalOpen = false;

  public clasificacion: any = [];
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
    this.cargarClasificacion()

    this.route.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (this.route.url!= '/editar-clasificacion') {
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
      clasificacion: [dato.clasificacion],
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
    this.actualizarClasificacion(this.editar.value);
  }

  public cargarClasificacion() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Clasificacion.php").subscribe( respuesta => {
      this.clasificacion = respuesta;
      //console.log(respuesta)
    })
  }
  public actualizarClasificacion(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Clasificacion.php",datos ).subscribe( respuesta => {
 
    })
  }

}
