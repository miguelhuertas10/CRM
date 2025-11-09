import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';
import { RestService } from '../rest.service';

@Component({
  selector: 'app-select-campana',
  templateUrl: './select-campana.page.html',
  styleUrls: ['./select-campana.page.scss'],
})
export class SelectCampanaPage implements OnInit {

  public campana: FormGroup | any;
  
  public campanas: any = [];

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.cargarCampanas({usuario: this.coockieService.getUsuario()})

    this.campana = this.formBuilder.group({
      campana: [''],
    })
  }

  enviar(){
    this.coockieService.setCampana(this.campana.value.campana)
    alert("Campaña seleccionada con exito")
    window.location.reload()
  }

  public cargarCampanas(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Campanas.php", data).subscribe( respuesta => {
      this.campanas = respuesta
    })
  }
}
