import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-masivos',
  templateUrl: './masivos.page.html',
  styleUrls: ['./masivos.page.scss'],
})
export class MasivosPage implements OnInit {

  public filtro: FormGroup | any;

  public origenes: any = [];
  public campanas: any = [];
  public datos: any = [];
  public isLoading: boolean = false;
  public progress: number = 0;
  public validate: boolean = false;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private formBuilder: FormBuilder, private cdRef: ChangeDetectorRef) { }

  ngOnInit() {
    this.cargarOrigenes()
    this.cargarCampanas({ usuario: this.coockieService.getUsuario() })

    this.filtro = this.formBuilder.group({
      fecha: [],
      campana: [],
      origen: [],
      masivo: [],
    })
  }

  enviar() {
    this.isLoading = true;
    this.validate = true;
    this.progress = 0;
    this.cargarMasivos(this.filtro.value)
  }

  // exportToExcel(): void {
  //   this.isLoading = true;
  //   this.progress = 0;
  //   this.cargarMasivos(this.filtro.value);
  // }

  masivos() {
    switch (this.filtro.value.masivo) {
      case '1':
        this.enviarMasivos1vez(this.datos)
        break;
      case '2':
        this.enviarMasivos2vez(this.datos)
        break;
      case '3':
        this.enviarMasivos3vez(this.datos)
        break;
      default:
        alert('Seleccione un masivo valido');
        break;
    }
  }

  generarExcel() {
    const datosParaExportar = this.datos.mensajes.map((item: any) => {
      return {
        placa: item.placa,
        celular: item.celular,
        fecha: item.fecha,
        dia: item.dia,
      };
    });

    // Crear hoja de cálculo
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(datosParaExportar);

    // Crear el libro y agregar la hoja
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Consulta');

    // Exportar el archivo
    XLSX.writeFile(workbook, 'Consulta.xlsx');

    // Mostrar alerta y refrescar la página
    alert('Consulta generada exitosamente.');
    this.isLoading = false;
    //window.location.reload();
  }



  public cargarOrigenes() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Origenes.php").subscribe(respuesta => {
      this.origenes = respuesta
      //console.log(respuesta)
    })
  }

  public cargarCampanas(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Campanas.php", data).subscribe(respuesta => {
      this.campanas = respuesta
    })
  }

  public cargarMasivos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Masivos.php", data).subscribe(respuesta => {
      console.log(respuesta)
      // this.campanas = respuesta

      this.datos = respuesta;  // Suponiendo que 'respuesta' es un objeto con 'items'

      // Verificar si hay elementos en la propiedad 'items'
      if (this.datos.mensajes && this.datos.mensajes.length > 0) {

        // Actualizamos el ciclo de vida de Angular para asegurar que la tabla se haya renderizado
        this.cdRef.detectChanges();

        // Luego, generamos el Excel
        this.generarExcel();
      } else {
        alert('No hay datos para exportar.');
        this.isLoading = false;
      }

    })
  }

  public enviarMasivos1vez(data: any) {
    this.restService.post("https://chatbotdiagnostiya.ddns.net/api/masivo_diagnostiya_1er_contacto", data).subscribe(respuesta => {
      alert('Masivos enviados correctamente');
    })
  }

  public enviarMasivos2vez(data: any) {
    this.restService.post("https://chatbotdiagnostiya.ddns.net/api/masivo_diagnostiya_2do_contacto", data).subscribe(respuesta => {
      alert('Masivos enviados correctamente');
    })
  }

  public enviarMasivos3vez(data: any) {
    this.restService.post("https://chatbotdiagnostiya.ddns.net/api/masivo_diagnostiya_3er_contacto", data).subscribe(respuesta => {
      alert('Masivos enviados correctamente');
    })
  }
}