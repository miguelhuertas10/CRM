import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-recursos',
  templateUrl: './recursos.page.html',
  styleUrls: ['./recursos.page.scss'],
})
export class RecursosPage implements OnInit {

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
      recurso: [''],
    })
  }
  handleRefresh(event: any) {
    window.location.reload()
  }
  crearDato(){
    this.crearRecursos(this.crear.value);
  }
  public crearRecursos(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Recursos.php",datos ).subscribe( respuesta => {

    })
  }

}
