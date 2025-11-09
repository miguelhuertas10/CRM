import { Component, OnInit } from '@angular/core';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auto-asignacion',
  templateUrl: './auto-asignacion.page.html',
  styleUrls: ['./auto-asignacion.page.scss'],
})
export class AutoAsignacionPage implements OnInit {

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private route: Router) { }

  ngOnInit() {
    let datos = {
      campana: this.coockieService.getCampana(),
      asesor: this.coockieService.getUsuario(),
    }

    this.asignarPlaca(datos)
  }

  public asignarPlaca(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Asignacion.php", data).subscribe( respuesta => {
      // this.resultado = respuesta
      let datos: any = respuesta
      let vehiculo = datos[0].placa
      console.log(respuesta)
      this.coockieService.setPlaca(vehiculo)
      this.route.navigate(['gestion']);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    })
  }

}
