import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.page.html',
  styleUrls: ['./usuario.page.scss'],
})
export class UsuarioPage implements OnInit {

  public sedes: any = [];
  public campanas: any = [];
  public perfiles: any = [];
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

    this.cargarCampanas();
    this.cargarSedes();
    this.cargarPerfiles();

    this.crear = this.formBuilder.group({
      documento: [''],
      username: [''],
      codigo: [''],
      email: [''],
      nombres: [''],
      apellidos: [''],
      password: [''],
      perfil: [''],
      campana: [''],
      sede: [''],
      estado: ['1'],
    })
  }
  handleRefresh(event: any) {
    window.location.reload()
  }
  crearDato(){
    this.crearUsuarios(this.crear.value);
    console.log(this.crear.value)
  }
  public crearUsuarios(datos: any){
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php",datos ).subscribe( respuesta => {
    })
  }

  public cargarSedes(){
    this.restService.get("http://localhost/CRMYABack/Maestros/Sedes.php").subscribe( respuesta => {
      let dato: any = respuesta
      this.sedes = dato.items
      //console.log(respuesta)
    })
  }

  public cargarCampanas(){
    this.restService.get("http://localhost/CRMYABack/Maestros/Campanas.php").subscribe( respuesta => {
      let dato: any = respuesta
      this.campanas = dato.items
      // console.log(respuesta)
    })
  }

  public cargarPerfiles(){
    this.restService.get("http://localhost/CRMYABack/Maestros/Perfiles.php").subscribe(respuesta =>{
      let dato: any = respuesta
      this.perfiles = dato.items
      // console.log(respuesta)
             console.log(this.perfiles)
    })
  }

}
