import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RestService } from 'src/app/rest.service';

@Component({
  selector: 'app-perfiles',
  templateUrl: './perfiles.page.html',
  styleUrls: ['./perfiles.page.scss'],
})
export class PerfilesPage implements OnInit {

  public perfiles: any = [];
  public crear: FormGroup|any;

  public alertButtons = [
    {
      text: 'OK',
      role: 'confirm',
      handler: () => {
        console.log('Alert confirmed');
        // window.location.reload()
      },
    },
  ];

  setResult(ev: any) {
    console.log(`Dismissed with role: ${ev.detail.role}`);
  }

  constructor(private restService: RestService, private formBuilder: FormBuilder) { }

  ngOnInit() {

    this.crear = this.formBuilder.group({
      perfil: ['',[Validators.required]],
      administrar: [false],
      gestionarQuejas: [false],
      asignar: [false],

      seleccionarCampana: [false],
      renovaciones: [false],
      gestionar: [false],
      enEspera: [false],

      validarPlaca: [false],
      crearVehiculo: [false],
      Cargues: [false],
      // cargarGestiones: [false],
      // cargarVehiculos: [false],
      
      // cargarContactos: [false],
      cambioCampana: [false],
      informes: [false],
      consultas: [false],
      cambiarClave: [false],
    })
  }




  // // Esto solo trae perfiles 
  // public cargarPerfiles(datos: any){
  //   this.restService.post("http://localhost/CRMYABack/Maestros/Perfiles.php", datos).subscribe(respuesta =>{

  //   })

  // this.restService.get("http://localhost/CRMYABack/Maestros/Perfiles.php").subscribe(respuesta =>{
  //   let dato: any = respuesta
  //   this.perfiles = dato.items
  //   // console.log(respuesta)
  //   console.log(this.perfiles)
  // })

// }

crearPerfil(){
  const datos : any = {};

  datos['perfil'] = this.crear.value.perfil
  datos['permisos'] = [
    {role:this.crear.value.perfil, title:'Administrar', url:'datos-maestros', icon:'mail', orden:'10', estado:this.crear.value.administrar},
    {role:this.crear.value.perfil, title:'Gestionar quejas', url:'gestion-pqrs', icon:'mail', orden:'20',estado:this.crear.value.gestionarQuejas},
    {role:this.crear.value.perfil, title:'Asignar', url:'asignar-vehiculos', icon:'mail', orden:'30', estado:this.crear.value.asignar},
    {role:this.crear.value.perfil, title:'Selecion de campaña', url:'select-campana', icon:'mail', orden:'40', estado:this.crear.value.seleccionarCampana},
    {role:this.crear.value.perfil, title:'Renovaciones', url:'renovacion-sede', icon:'mail', orden:'50', estado:this.crear.value.renovaciones},
    {role:this.crear.value.perfil, title:'Gestionar', url:'gestionar', icon:'mail', orden:'60', estado:this.crear.value.gestionar},
    {role:this.crear.value.perfil, title:'En espera', url:'pendientes', icon:'mail', orden:'70', estado:this.crear.value.enEspera},
    {role:this.crear.value.perfil, title:'Validar placa', url:'validar-placa', icon:'mail', orden:'80', estado:this.crear.value.validarPlaca},
    {role:this.crear.value.perfil, title:'Crear vehiculo', url:'crear-vehiculo', icon:'mail', orden:'90', estado:this.crear.value.crearVehiculo},
    {role:this.crear.value.perfil, title:'Cargues', url:'cargues', icon:'mail', orden:'100', estado:this.crear.value.crearVehiculo},
    // {role:this.crear.value.perfil, title:'Administrar', url:'datos-maestros', icon:'mail', orden:'10', estado:this.crear.value.cargarGestiones},
    // {role:this.crear.value.perfil, title:'Administrar', url:'datos-maestros', icon:'mail', orden:'10', estado:this.crear.value.cargarVehiculos},
    // {role:this.crear.value.perfil, title:'Administrar', url:'datos-maestros', icon:'mail', orden:'10', estado:this.crear.value.cargarContactos},
    // {role:this.crear.value.perfil, title:'Administrar', url:'datos-maestros', icon:'mail', orden:'10', estado:this.crear.value.cambioCampana},
    {role:this.crear.value.perfil, title:'Informes', url:'informes', icon:'mail', orden:'110', estado:this.crear.value.informes},
    {role:this.crear.value.perfil, title:'Consultas', url:'consultas', icon:'mail', orden:'120', estado:this.crear.value.consultas},
    {role:this.crear.value.perfil, title:'Cambiar clave', url:'cambio-clave', icon:'mail', orden:'130', estado:this.crear.value.cambiarClave}
  ]
  this.crearPerfiles(datos);
  // setTimeout(() => {
  //   this.crearPerfiles(datos);
  // }, 1000);
  console.log(datos)
}

public crearPerfiles(datos: any) {
  this.restService.post("http://localhost/CRMYABack/Maestros/Perfiles.php", datos).subscribe( respuesta => {
    console.log(respuesta)
  })
}

public crearPermisos(datosPermisos:any){
  this.restService.post("http://localhost/CRMYABack/Maestros/Permisos.php", datosPermisos).subscribe( respuesta =>{ 
        console.log(datosPermisos);
  })
      console.log(datosPermisos);
}

handleRefresh(event: any) {
  window.location.reload()
}
}
