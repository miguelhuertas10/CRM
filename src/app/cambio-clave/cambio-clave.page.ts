import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';
import { RestService } from '../rest.service';

@Component({
  selector: 'app-cambio-clave',
  templateUrl: './cambio-clave.page.html',
  styleUrls: ['./cambio-clave.page.scss'],
})
export class CambioClavePage implements OnInit {

  public usuario: FormGroup | any;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.usuario = this.formBuilder.group({
      username: [this.coockieService.getUsuario()],
      clave: [''],
    })
  }

  enviar(){
    this.cambioClave(this.usuario.value)
    //console.log(this.usuario.value)
  }

  public cambioClave(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", data).subscribe( respuesta => {
      alert('Clave cambiada con exito')
      window.location.reload()
    })
  }
}
