import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cargues',
  templateUrl: './cargues.page.html',
  styleUrls: ['./cargues.page.scss'],
})
export class CarguesPage implements OnInit {

  constructor(private routes: Router) { }

  ngOnInit() {
  }

  navigateToCargueVehiculos(ruta: any) {
    this.routes.navigate([ruta]);
  }

}
