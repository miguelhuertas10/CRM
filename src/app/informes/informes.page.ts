import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-informes',
  templateUrl: './informes.page.html',
  styleUrls: ['./informes.page.scss'],
})
export class InformesPage implements OnInit {

  public Informes: FormGroup | any;
  public Infor: any = [];

  public Dato: any;

  constructor(private formBuilder: FormBuilder) { }

  ngOnInit() {
    this.Informes = this.formBuilder.group({
      informe: [],
    })
    this.Infor = [
      { data: 'Comercial' },
      { data: 'Seguros' },
    ]
  }

  datos(){
    this.Dato = this.Informes.value.informe;
  }
}
