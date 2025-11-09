import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { RestService } from '../../rest.service';

@Component({
  selector: 'app-cargar-contactos',
  templateUrl: './cargar-contactos.page.html',
  styleUrls: ['./cargar-contactos.page.scss'],
})
export class CargarContactosPage implements OnInit {

  public file: any;
  public resultado: any;

  private calendar: any = [{
    documento: '',
  }];

  constructor(private restService: RestService) { }

  ngOnInit() {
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
  
    enviar(){
      this.calendar[0].documento = this.file;
      this.cargarArchivo(this.calendar[0])
      setTimeout(this.generarExcel, 5000);
    }
  
    // exportToExcel(): void {
    //   this.cargarBase(this.consulta.value);
    //   setTimeout(this.generarExcel, 5000);
    // }
  
    generarExcel(){
      let element = document.getElementById('season-tble');
      const worksheet: XLSX.WorkSheet = XLSX.utils.table_to_sheet(element);
  
      const book: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, worksheet, 'Resultado');
  
      XLSX.writeFile(book, 'ResultadoCargue.xlsx');
    }
  
    public cargarArchivo(data: any) {
      this.restService.post("http://localhost/CRMYABack/Maestros/Cargue.php", data).subscribe( respuesta => {
        this.resultado = respuesta
        console.log(respuesta)
      })
    }
}
