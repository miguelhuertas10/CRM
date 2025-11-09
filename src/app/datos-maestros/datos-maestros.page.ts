import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-datos-maestros',
  templateUrl: './datos-maestros.page.html',
  styleUrls: ['./datos-maestros.page.scss'],
})
export class DatosMaestrosPage implements OnInit {

  constructor(private route: Router) { }

  ngOnInit() {
  }

  irRuta(ruta: string) {
    this.route.navigate([ruta])
  }

}
