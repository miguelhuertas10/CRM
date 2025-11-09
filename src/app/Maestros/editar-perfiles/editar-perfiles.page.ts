import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-editar-perfiles',
  templateUrl: './editar-perfiles.page.html',
  styleUrls: ['./editar-perfiles.page.scss'],
})
export class EditarPerfilesPage implements OnInit {

  public editar: FormGroup | any;
  public perfiles: any = [];
  // public permisos: any = [];

  public permisosFiltrados: any = [];
  public rolSeleccionado: any;
  public perfilSeleccionado: string = '';


  isModalOpen = false;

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

  constructor(private restService: RestService, private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.cargarPerfiles();
  }


  inicio() {
    if (this.permisosFiltrados.mensaje == 'No hay elementos') {
      this.editar = this.formBuilder.group({
        perfil: [this.perfilSeleccionado],
        administrar: [0],
        gestionarQuejas: [0],
        asignar: [0],
        seleccionarCampana: [0],
        renovaciones: [0],
        gestionar: [0],
        enEspera: [0],
        validarPlaca: [0],
        crearVehiculo: [0],
        cargue: [0],
        // cargarGestiones: [parseInt(this.permisosFiltrados[9].estado)],
        // cargarVehiculos: [parseInt(this.permisosFiltrados[10].estado)],
        // cargarContactos: [parseInt(this.permisosFiltrados[11].estado)],
        // cambioCampana: [parseInt(this.permisosFiltrados[12].estado)],
        informes: [0],
        consultas: [0],
        cambiarClave: [1],
      })
    } else {
      this.editar = this.formBuilder.group({
        perfil: [this.perfilSeleccionado],
        administrar: [parseInt(this.permisosFiltrados[0].estado)],
        gestionarQuejas: [parseInt(this.permisosFiltrados[1].estado)],
        asignar: [parseInt(this.permisosFiltrados[2].estado)],
        seleccionarCampana: [parseInt(this.permisosFiltrados[3].estado)],
        renovaciones: [parseInt(this.permisosFiltrados[4].estado)],
        gestionar: [parseInt(this.permisosFiltrados[5].estado)],
        enEspera: [parseInt(this.permisosFiltrados[6].estado)],
        validarPlaca: [parseInt(this.permisosFiltrados[7].estado)],
        crearVehiculo: [parseInt(this.permisosFiltrados[8].estado)],
        cargue: [parseInt(this.permisosFiltrados[9].estado)],
        // cargarGestiones: [parseInt(this.permisosFiltrados[9].estado)],
        // cargarVehiculos: [parseInt(this.permisosFiltrados[10].estado)],
        // cargarContactos: [parseInt(this.permisosFiltrados[11].estado)],
        // cambioCampana: [parseInt(this.permisosFiltrados[12].estado)],
        informes: [parseInt(this.permisosFiltrados[10].estado)],
        consultas: [parseInt(this.permisosFiltrados[11].estado)],
        cambiarClave: [true],
      })
    }
  }

  // crearPerfil() {

  // }

  public cargarPerfiles() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Perfiles.php").subscribe(respuesta => {
      let dato: any = respuesta
      this.perfiles = dato.items
    })
  }

  public cargarPermisos(dato: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Permisos.php", dato).subscribe(respuesta => {
      this.permisosFiltrados = respuesta
      console.log(this.permisosFiltrados)
    })
  }



  setOpen(isOpen: boolean, dato: any) {
    this.rolSeleccionado = dato.id;
    this.perfilSeleccionado = dato.perfil;
    // console.log('Rol seleccionado:', dato);
    this.cargarPermisos({ perfil: dato.id });
    // this.permisosFiltrados = this.permisos.filter((p: any) => p.role == this.rolSeleccionado);


    setTimeout(() => {
      this.inicio();
      this.isModalOpen = isOpen;
    }, 500);

  }


  public actualizarPerfiles(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Perfiles.php", datos).subscribe(respuesta => {

    })
  }
  
  public actualizarPermisos(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Permisos.php", datos).subscribe(respuesta => {
      console.log('Permisos actualizados:', respuesta);
    })
  }


  actualizar() {
    const datos = [
      // { id: this.permisosFiltrados[0].id, role: this.rolSeleccionado, estado: this.editar.value.administrar ? 1 : 0 },
      // { id: this.permisosFiltrados[1].id, role: this.rolSeleccionado, estado: this.editar.value.gestionarQuejas ? 1 : 0 },
      // { id: this.permisosFiltrados[2].id, role: this.rolSeleccionado, estado: this.editar.value.asignar ? 1 : 0 },
      // { id: this.permisosFiltrados[3].id, role: this.rolSeleccionado, estado: this.editar.value.seleccionarCampana ? 1 : 0 },
      // { id: this.permisosFiltrados[4].id, role: this.rolSeleccionado, estado: this.editar.value.renovaciones ? 1 : 0 },
      // { id: this.permisosFiltrados[5].id, role: this.rolSeleccionado, estado: this.editar.value.gestionar ? 1 : 0 },
      // { id: this.permisosFiltrados[6].id, role: this.rolSeleccionado, estado: this.editar.value.enEspera ? 1 : 0 },
      // { id: this.permisosFiltrados[7].id, role: this.rolSeleccionado, estado: this.editar.value.validarPlaca ? 1 : 0 },
      // { id: this.permisosFiltrados[8].id, role: this.rolSeleccionado, estado: this.editar.value.crearVehiculo ? 1 : 0 },
      // { id: this.permisosFiltrados[9].id, role: this.rolSeleccionado, estado: this.editar.value.cargarGestiones ? 1 : 0 },
      // { id: this.permisosFiltrados[10].id, role: this.rolSeleccionado, estado: this.editar.value.cargarVehiculos ? 1 : 0 },
      // { id: this.permisosFiltrados[11].id, role: this.rolSeleccionado, estado: this.editar.value.cargarContactos ? 1 : 0 },
      // { id: this.permisosFiltrados[12].id, role: this.rolSeleccionado, estado: this.editar.value.cambioCampana ? 1 : 0 },
      // { id: this.permisosFiltrados[13].id, role: this.rolSeleccionado, estado: this.editar.value.informes ? 1 : 0 },
      // { id: this.permisosFiltrados[14].id, role: this.rolSeleccionado, estado: this.editar.value.consultas ? 1 : 0 },
      // { id: this.permisosFiltrados[15].id, role: this.rolSeleccionado, estado: this.editar.value.cambiarClave ? 1 : 0 },

      { id: this.permisosFiltrados[0].id, role: this.rolSeleccionado, estado: this.editar.value.administrar},
      { id: this.permisosFiltrados[1].id, role: this.rolSeleccionado, estado: this.editar.value.gestionarQuejas},
      { id: this.permisosFiltrados[2].id, role: this.rolSeleccionado, estado: this.editar.value.asignar},
      { id: this.permisosFiltrados[3].id, role: this.rolSeleccionado, estado: this.editar.value.seleccionarCampana},
      { id: this.permisosFiltrados[4].id, role: this.rolSeleccionado, estado: this.editar.value.renovaciones},
      { id: this.permisosFiltrados[5].id, role: this.rolSeleccionado, estado: this.editar.value.gestionar},
      { id: this.permisosFiltrados[6].id, role: this.rolSeleccionado, estado: this.editar.value.enEspera},
      { id: this.permisosFiltrados[7].id, role: this.rolSeleccionado, estado: this.editar.value.validarPlaca},
      { id: this.permisosFiltrados[8].id, role: this.rolSeleccionado, estado: this.editar.value.crearVehiculo},
      { id: this.permisosFiltrados[9].id, role: this.rolSeleccionado, estado: this.editar.value.cargue},
      // { id: this.permisosFiltrados[9].id, role: this.rolSeleccionado, estado: this.editar.value.cargarGestiones},
      // { id: this.permisosFiltrados[10].id, role: this.rolSeleccionado, estado: this.editar.value.cargarVehiculos},
      // { id: this.permisosFiltrados[11].id, role: this.rolSeleccionado, estado: this.editar.value.cargarContactos},
      // { id: this.permisosFiltrados[12].id, role: this.rolSeleccionado, estado: this.editar.value.cambioCampana},
      { id: this.permisosFiltrados[10].id, role: this.rolSeleccionado, estado: this.editar.value.informes},
      { id: this.permisosFiltrados[11].id, role: this.rolSeleccionado, estado: this.editar.value.consultas},
      { id: this.permisosFiltrados[12].id, role: this.rolSeleccionado, estado: 1},
    ] 

    const datosPerfActualizar = {
      id: this.rolSeleccionado,
      perfil: this.editar.value.perfil
    };
    this.actualizarPerfiles(datosPerfActualizar);
    this.actualizarPermisos(datos);
    // console.log(datos)

  }


  confirm() {
    this.isModalOpen = false
  }
}
