import { Component } from '@angular/core';
import { GestionCookiesService } from './gestion-cookies.service';
import { RestService } from './rest.service';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder } from '@angular/forms';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  // public appPages = [
  //   { title: 'Login', url: '/login', icon: 'mail' },
  // ];

  public notifyForm: FormGroup | any;

  public notif: any;

  // Variable para validar si esta logueado o no
  public logueado: boolean = false;

  public appPages: any;
  public menuAprob: any = [];
  public perfil: any;

  public asesor = this.coockieService.getUsuario()
  public campana = this.coockieService.getCampana()
  constructor(private coockieService: GestionCookiesService, private restService: RestService, private formBuilder: FormBuilder, private router: Router) {}

  ngOnInit(){

    this.notifyForm = this.formBuilder.group({
      asesor: [this.asesor],
      campana: [this.campana],
    })

    // Condicion para verificar si tiene acceso o esta logueado
    if(this.coockieService.getAccess()){

      //Colocamos true en la variable porque ya esta logueado
      this.logueado = true
      // this.actualizarChatsNoLeidos(this.notifyForm.value);
    } 

    // let Pages0 = [

    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages1 = [

    //   { title: 'Administrar', url: '/datos-maestros', icon: 'mail' },
    //   { title: 'Gestionar quejas', url: '/gestion-pqrs', icon: 'mail' },
    //   { title: 'Asignar', url: '/asignar-vehiculos', icon: 'mail' },
    //   { title: 'Seleccionar campaña', url: '/select-campana', icon: 'mail' },
    //   { title: 'Renovaciones', url: '/renovacion-sede', icon: 'mail' },
    //   { title: 'Gestionar', url: '/gestionar', icon: 'mail' },
    //   { title: 'En espera', url: '/pendientes', icon: 'mail' },
    //   { title: 'Validar placa', url: '/validar-placa', icon: 'mail' },

    //   { title: 'Crear vehiculo', url: '/crear-vehiculo', icon: 'mail' },
    //   { title: 'Cargar gestiones', url: '/cargue-marketing', icon: 'mail' },
    //   { title: 'Cargar vehiculos', url: '/cargue-vehiculos', icon: 'mail' },
    //   { title: 'Cargar contactos', url: '/cargar-contactos', icon: 'mail' },
    //   { title: 'Cambio de campaña', url: '/cargue-campana', icon: 'mail' },
    //   { title: 'Informes', url: '/informes', icon: 'mail' },
    //   { title: 'Consultas', url: '/consultas', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages3 = [

    //   { title: 'Asignar', url: '/asignar-vehiculos', icon: 'mail' },
    //   { title: 'Seleccionar campaña', url: '/select-campana', icon: 'mail' },
    //   { title: 'Gestionar', url: '/gestionar', icon: 'mail' },
    //   { title: 'En espera', url: '/pendientes', icon: 'mail' },
    //   { title: 'Crear vehiculo', url: '/crear-vehiculo', icon: 'mail' },
    //   { title: 'Informes', url: '/informes', icon: 'mail' },
    //   { title: 'Consultas', url: '/consultas', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages4 = [

    //   { title: 'Seleccionar campaña', url: '/select-campana', icon: 'mail' },
    //   { title: 'Gestionar', url: '/gestionar', icon: 'mail' },
    //   { title: 'En espera', url: '/pendientes', icon: 'mail' },
    //   { title: 'Crear vehiculo', url: '/crear-vehiculo', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages5 = [

    //   { title: 'Seleccionar campaña', url: '/select-campana', icon: 'mail' },
    //   { title: 'Ventas seguros', url: '/ventas-seguros', icon: 'mail' },
    //   { title: 'Seguros', url: '/seguros', icon: 'mail' },
    //   { title: 'Recordatorios', url: '/recordatorios-seg', icon: 'mail' },
    //   { title: 'Crear vehiculo', url: '/crear-vehiculo', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages6 = [

    //   { title: 'Seleccionar campaña', url: '/select-campana', icon: 'mail' },
    //   { title: 'Ventas seguros', url: '/ventas-seguros', icon: 'mail' },
    //   { title: 'Seguros', url: '/seguros', icon: 'mail' },
    //   { title: 'Recordatorios', url: '/recordatorios-seg', icon: 'mail' },
    //   { title: 'Crear vehiculo', url: '/crear-vehiculo', icon: 'mail' },
    //   { title: 'Informes', url: '/informes', icon: 'mail' },
    //   { title: 'Consultas', url: '/consultas', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages7 = [

    //   { title: 'Gestionar quejas', url: '/gestion-pqrs', icon: 'mail' },
    //   { title: 'Crear vehiculo', url: '/crear-vehiculo', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages9 = [
    //   { title: 'Seleccionar campaña', url: '/select-campana', icon: 'mail' },
    //   { title: 'Renovaciones', url: '/renovacion-sede', icon: 'mail' },
    //   { title: 'Consultas', url: '/consultas', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // let Pages10 = [
    //   { title: 'Seleccionar campaña', url: '/select-campana', icon: 'mail' },
    //   { title: 'Gestionar', url: '/gestionar', icon: 'mail' },
    //   { title: 'En espera', url: '/pendientes', icon: 'mail' },
    //   { title: 'Crear vehiculo', url: '/crear-vehiculo', icon: 'mail' },
    //   { title: 'Informes', url: '/informes', icon: 'mail' },
    //   { title: 'Consultas', url: '/consultas', icon: 'mail' },
    //   { title: 'Cambiar clave', url: '/cambio-clave', icon: 'mail' },
    // ];

    // if(this.coockieService.getPerfil() < 3){
    //   this.appPages = Pages1;
    // }if(this.coockieService.getPerfil() == 3){
    //   this.appPages = Pages3;
    // }if(this.coockieService.getPerfil() == 4){
    //   this.appPages = Pages4;
    // }if(this.coockieService.getPerfil() == 5){
    //   this.appPages = Pages5;
    // }if(this.coockieService.getPerfil() == 6){
    //   this.appPages = Pages6;
    // }if(this.coockieService.getPerfil() == 7){
    //   this.appPages = Pages7;
    // }if(this.coockieService.getPerfil() == 9){
    //   this.appPages = Pages9;
    // }if(this.coockieService.getPerfil() == 10){
    //   this.appPages = Pages10;
    // }if(this.coockieService.getPerfil() == 0){
    //   this.appPages = Pages0;
    // }

    this.pruebaPost();

  }

  irAChats() {
    this.router.navigate(['chat'])
  }

  public actualizarChatsNoLeidos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Chatbot.php", data).subscribe(respuesta => {
      let resp: any = respuesta
      this.notif = resp[0].nMensajes
    })
  }

   public pruebaPost(){
    const role = {role: this.coockieService.getPerfil()}; 
    this.restService.post("http://localhost/CRMYABack/Maestros/Permisos.php",role).subscribe(respuesta => {

      this.perfil = respuesta;
      // console.log(role)
      // console.log(this.perfil);
      // console.log(respuesta);
      this.appPages = respuesta

  })  

  
  }

  salir(){
    this.coockieService.setLogOut();
    window.location.reload();
  }
}