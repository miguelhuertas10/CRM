import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-campanas',
  templateUrl: './campanas.page.html',
  styleUrls: ['./campanas.page.scss'],
})
export class CampanasPage implements OnInit {

  public crear: FormGroup | any;

  constructor(private restService: RestService, private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.crear = this.formBuilder.group({
      campana: [''],
    })
  }

  crearDato(){
    this.crearCampana(this.crear.value);
    console.log(this.crear.value)
  }

  public crearCampana(datos: any){
    this.restService.post("http://localhost/CRMYABack/Maestros/Campanas.php",datos ).subscribe( respuesta => {
    })
  }

  handleRefresh(event: any) {
    window.location.reload()
  }
}
