import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-clasificacion',
  templateUrl: './clasificacion.page.html',
  styleUrls: ['./clasificacion.page.scss'],
})
export class ClasificacionPage implements OnInit {

  public crear: FormGroup | any;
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

  constructor(private restService: RestService, private formBuilder: FormBuilder) {

   }

  ngOnInit() {
    this.crear = this.formBuilder.group({
      clasificacion: [''],
    })
  }
  handleRefresh(event: any) {
    window.location.reload()
  }
  crearDato(){
    this.crearClasificacion(this.crear.value);
  }
  public crearClasificacion(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Clasificacion.php",datos ).subscribe( respuesta => {

    })
  }
}
