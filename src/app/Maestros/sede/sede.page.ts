import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-sede',
  templateUrl: './sede.page.html',
  styleUrls: ['./sede.page.scss'],
})
export class SedePage implements OnInit {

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
      sede: [''],
    })
  }
  handleRefresh(event: any) {
    window.location.reload()
  }
  crearDato(){
    this.crearSede(this.crear.value);
  }
  public crearSede(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Sedes.php",datos ).subscribe( respuesta => {

    })
  }

}
