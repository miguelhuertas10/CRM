import { Component, OnInit } from '@angular/core';
import { RestService } from '../rest.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  public usuario: FormGroup | any;

  constructor(private restService: RestService, private formBuilder: FormBuilder, private coockieService: GestionCookiesService, private route: Router) { }

  ngOnInit() {
    if(this.coockieService.getAccess()){
      this.route.navigate(['/']);
    }

    this.usuario = this.formBuilder.group({
      usuario: [''],
      clave: [''],
    })
  }

  enviar(){
    this.validarUsuario(this.usuario.value)
  }

  clave(){
    // window.location.replace('https://itvcolombia.com/olvido-clave')
  }

  public validarUsuario(data: any) {
    // console.log(data);
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", data).subscribe( respuesta => {
      let tocken: any;
      tocken = respuesta;
      if(tocken.mensaje){
        alert(tocken.mensaje);
      }else{
        this.coockieService.setTocken(tocken.tocken)
        this.coockieService.setCampanaIni(tocken.tocken)
        window.location.reload()
      }
    })
  }
}
