import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { IonModal } from '@ionic/angular';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-editar-recursos',
  templateUrl: './editar-recursos.page.html',
  styleUrls: ['./editar-recursos.page.scss'],
})
export class EditarRecursosPage implements OnInit {

  @ViewChild(IonModal) modal: IonModal | any;
  isModalOpen = false;

  public recursos: any = [];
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
    this.cargarRecursos()

    this.route.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (this.route.url!= '/editar-recursos') {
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
      recurso: [dato.recurso],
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
    this.actualizarRecursos(this.editar.value);
  }

  public cargarRecursos() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Recursos.php").subscribe( respuesta => {
      this.recursos = respuesta;
      //console.log(respuesta)
    })
  }
  public actualizarRecursos(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Recursos.php",datos ).subscribe( respuesta => {
 
    })
  }

}
