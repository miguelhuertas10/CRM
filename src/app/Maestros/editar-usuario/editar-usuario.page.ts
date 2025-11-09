import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { IonModal } from '@ionic/angular';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-editar-usuario',
  templateUrl: './editar-usuario.page.html',
  styleUrls: ['./editar-usuario.page.scss'],
})
export class EditarUsuarioPage implements OnInit {

  @ViewChild(IonModal) modal: IonModal | any;
  isModalOpen = false;
  isModalOpenCampana = false;
  public campanas: any = [];
  public campanasusuario: any = [];
  public perfiles: any = [];
  public sedes: any = [];
  public item: any;
  public usuarios: any = [];
  public editar: FormGroup | any;
  public nuevaCampana: FormGroup | any;
  public usuario: any;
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
    this.cargarCampanas();
    this.cargarUsuarios();
    this.cargarSedes();
    this.cargarPerfiles();

    this.route.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (this.route.url != '/editar-usuario') {
          setTimeout(() => {
            window.location.reload();
          }, 500);
        }
      }
    });
  }

  generarform(dato: any) {
    // console.log(dato);

    this.editar = this.formBuilder.group({
      id: [''],
      documento: [dato.documento],
      username: [dato.username],
      email: [dato.email],
      nombres: [dato.nombres],
      apellidos: [dato.apellidos],
      perfil: [dato.perfilCRM],
      campana: [dato.campana],
      sede: [dato.sede],
      estado: [dato.estado],
    })
  }

  generarformCampana(dato: any) {
    // console.log(dato);

    this.nuevaCampana = this.formBuilder.group({
      username: [dato.username],
      ncampana: [''],
    })
  }

  cambiarClave(username: any) {
    let data = {
      username: username,
      clave: 'Diagnostiya123'
    }
    this.actualizarUsuarios(data)
  }

  onMyBooleanChange() {
    //console.log(this.editar.value);
  }

  setOpen(isOpen: boolean, dato: any) {
    if (dato.estado == 0) {
      dato.estado = false
    } else {
      dato.estado = true
    }

    this.generarform(dato)
    this.isModalOpen = isOpen;
  }

  setOpenCampana(isOpen: boolean, dato: any) {
    this.cargarCampanasxAsesor({ usuario: dato.username })
    this.generarformCampana(dato)
    this.usuario = dato.username
    this.isModalOpenCampana = isOpen;
  }

  enviarCampana() {
    // console.log(this.nuevaCampana.value)
    this.agregarCampanasxAsesor(this.nuevaCampana.value);
  }

  eliminarCampana(campana: any) {
    let data = {
      user: this.usuario,
      dcampana: campana
    }
    // console.log(data)
    this.agregarCampanasxAsesor(data);
  }

  handleRefresh(event: any) {
    window.location.reload()
  }

  confirm() {
    this.isModalOpen = false
    this.isModalOpenCampana = false
  }

  actualizar() {
    // console.log(this.editar.value)
    this.insertUsuarios(this.editar.value);
    this.actualizarUsuarios(this.editar.value);
  }

  public cargarUsuarios() {
    this.restService.get("http://localhost/CRMYABack/Maestros/UsuariosITV.php?all=%27%27").subscribe(respuesta => {
      let resp: any = respuesta
      this.usuarios = resp.items;

      // console.log(respuesta)
    })
  }

  public actualizarUsuarios(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", datos).subscribe(respuesta => {
      alert("Dato actualizado con exito")
      window.location.reload()
    })
  }

  public insertUsuarios(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", datos).subscribe(respuesta => {
      // alert("Dato actualizado con exito")
      // window.location.reload()
    })
  }

  public cargarSedes() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Sedes.php").subscribe(respuesta => {
      let dato: any = respuesta
      this.sedes = dato.items
      //console.log(respuesta)
    })
  }

  public cargarCampanas() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Campanas.php").subscribe(respuesta => {
      let dato: any = respuesta
      this.campanas = dato.items
      //console.log(respuesta)
    })
  }

  public cargarPerfiles() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Perfiles.php").subscribe(respuesta => {
      let dato: any = respuesta
      this.perfiles = dato.items

    })
  }

  public cargarCampanasxAsesor(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Campanas.php", data).subscribe(respuesta => {
      let dato: any = respuesta
      this.campanasusuario = dato.items
      // console.log(respuesta)
    })
  }

  public agregarCampanasxAsesor(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Campanas.php", data).subscribe(respuesta => {
      this.cargarCampanasxAsesor({ usuario: this.usuario })      
    })
  }
}
