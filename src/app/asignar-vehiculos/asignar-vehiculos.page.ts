import { Component, OnInit } from '@angular/core';
import { RestService } from '../rest.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';

@Component({
  selector: 'app-asignar-vehiculos',
  templateUrl: './asignar-vehiculos.page.html',
  styleUrls: ['./asignar-vehiculos.page.scss'],
})
export class AsignarVehiculosPage implements OnInit {

  public asignar: FormGroup | any;
  public file: any;
  //public users: FormGroup | any;

  public dias: any = [];
  public asesores: any = [];
  public acompanamiento: any = [];
  public now = new Date();

  public base: any = [];

  constructor(private restService: RestService, private formBuilder: FormBuilder, private coockieService: GestionCookiesService) { }

  ngOnInit() {
    this.cargarAsesores({campana: this.coockieService.getCampana()})
    this.cargarAcompanamiento()

    //let now = new Date();
    // now.setHours(-5);
    // now.setMinutes(0);
    // now.setSeconds(0);

    this.asignar = this.formBuilder.group({
      placa: [''],
      acompanamiento: [''],
      asesor: [''],
      campana: [this.coockieService.getCampana()],
      fechaIni: [this.now.toISOString()],
      fechaFin: [this.now.toISOString()],
      asesornuevo: [''],
      limite: [''],
      file: []
    })
  }

  enviar(){
    this.asignar.value.file = this.file;
    console.log(this.asignar.value)

    if(confirm('Esta seguro que desea reasignar estas placas?')){
      if(this.asignar.value.placa == ''){
        this.cargarAsignacion(this.asignar.value)
      }else{
        if(this.asignar.value.asesornuevo[1] != null){
          alert("Puede seleccionar maximo 1 asesor nuevo para esta asignacion")
        }else{
          this.cargarAsignacion(this.asignar.value)
        }
      }
    }
  }

  capturarFile(event: any): any {
    const archivoCapturado = event.target.files[0]
    this.extraerBase64(archivoCapturado).then((imagen: any) => {
      this.file = imagen.base;
    })
  }

  extraerBase64 = async ($event: any) => new Promise((resolve, reject): any => {
    try {
      const reader = new FileReader();
      reader.readAsDataURL($event);
      reader.onload = () => {
        resolve({
          base: reader.result
        });
      };
      reader.onerror = error => {
        resolve({
          base: null
        });
      };

    } catch (e) {
      return null;
    }
  })

  distribucion(){
    let datos: any = {
      campana: this.coockieService.getCampana(),
      inicio: this.asignar.value.fechaIni,
      final: this.asignar.value.fechaFin
    }

    console.log(datos)
    this.cargarDistribucion(datos)

  }

  public cargarAsignacion(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      let mensaje: any = [];
      mensaje = respuesta
      // alert(mensaje.mensaje);
      alert(mensaje.mensaje)
      //this.dias = respuesta
    })
  }

  public cargarDistribucion(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      console.log(respuesta)
      this.base = respuesta
    })
  }

  public cargarAsesores(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Usuarios.php", data).subscribe( respuesta => {
      this.asesores = respuesta
    })
  }

  public cargarAcompanamiento() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Acompanamiento.php").subscribe( respuesta => {
      this.acompanamiento = respuesta
      //console.log(respuesta)
    })
  }
}
