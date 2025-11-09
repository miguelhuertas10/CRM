import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import * as XLSX from 'xlsx';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';

@Component({
  selector: 'app-consultas',
  templateUrl: './consultas.page.html',
  styleUrls: ['./consultas.page.scss'],
})
export class ConsultasPage implements OnInit {

  public consulta: FormGroup | any;

  public datos: any = [];
  public isLoading: boolean = false;
  public progress: number = 0;
  public perfil: any = this.coockieService.getPerfil();
  public campana: any = this.coockieService.getCampana();

  constructor(private cdRef: ChangeDetectorRef, private restService: RestService, private formBuilder: FormBuilder, private coockieService: GestionCookiesService) { }

  ngOnInit() {
    let now = new Date();
    let tipoConsulta = "="

    if (this.perfil < 3) {
      this.campana = "%%";
      tipoConsulta = "LIKE"
    }

    this.consulta = this.formBuilder.group({
      base: [''],
      campana: [this.campana],
      fechaInicio: [now.toISOString()],
      fechaFin: [now.toISOString()],
      tipoConsulta: [tipoConsulta],
    })
  }

  public validarDatos(): boolean {
    const { base, campana, fechaInicio, fechaFin } = this.consulta.value;

    if (!base) {
      alert("Seleccione una base");
      return false;
    }

    if (!fechaInicio || !this.isValidDate(fechaInicio)) {
      alert("Ingrese una fecha de inicio válida");
      return false;
    }

    if (!fechaFin || !this.isValidDate(fechaFin)) {
      alert("Ingrese una fecha de fin válida");
      return false;
    }

    return true;
  }

  private isValidDate(dateString: string): boolean {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    return regex.test(dateString);
  }

  exportToExcel(): void {

    if (!this.validarDatos()) {
      return;
    }

    this.isLoading = true;
    this.progress = 0;
    if (this.consulta.value.base === '5') {
      this.consulta.value.campana = this.coockieService.getCampana();
    }
    this.cargarBase(this.consulta.value);
  }

  generarExcel() {
    const datosParaExportar = this.datos.items.map((item: any) => {
      switch (this.consulta.value.base) {
        case '1':
          return {
            placa: item.placa,
            campana: item.campana,
            fecha_vrtm: this.formatearFechaSinHora(item.fecha_vrtm),
            asesor: item.asesor,
            accion: item.accion,
            fecha_gestion: this.formatearFecha(item.fecha_gestion),
            resultado: item.resultado,
            acompanamiento: item.acompanamiento,
            canal: item.canal,
            tipo_servicio: item.tipo_servicio,
            tipo_vehiculo: item.tipo_vehiculo,
            sede: item.sede,
            origen: item.origen,
            CDA: item.CDA,
          };
        case '2':
          return {
            vehiculo: item.vehiculo,
            fecha_gestion: this.formatearFecha(item.fecha_gestion),
            fecha_negociacion: this.formatearFecha(item.fecha_negociacion),
            asesor: item.asesor,
            acompanamiento: item.acompanamiento,
            canal: item.canal,
            tipo_revision: item.tipo_revision,
            resultado: item.resultado,
            accion: item.accion,
            tipo: item.tipo,
            observacion: item.observacion,
            valor: item.valor,
          };
        case '3':
          return {
            placa: item.placa,
            sede: item.sede,
            fecha_revi: this.formatearFecha(item.fecha_revi),
            asesor: item.asesor,
            accion: item.accion,
            fecha_gestion: this.formatearFecha(item.fecha_gestion),
            tipo_servicio: item.tipo_servicio,
            tipo_vehiculo: item.tipo_vehiculo,
          };
        case '4':
          return {
            placa: item.vehiculo,
            cedula: item.cliente,
            asesor: item.asesor,
            celular1: item.celular1,
            celular2: item.celular2,
            fecha_vrtm: this.formatearFechaSinHora(item.fecha_vrtm),
            campaña: item.campana,
            sede: item.sede,
            codigo: item.codigo,
            nombre: item.nombre,
            email: item.email,
            origen: item.origen,
            acompanamiento: item.acompanamiento,
          };
        case '5':
          return {
            placa: item.vehiculo,
            asesor: item.asesor,
            fecha_vrtm: this.formatearFechaSinHora(item.fecha_vrtm),
            campaña: item.campana,
            sede: item.sede,
            accion: item.accion,
            resultado: item.resultado,
            acompanamiento: item.acompanamiento,
            origen: item.origen,
          };
        case '6':
          return {
            recurso: item.recurso,
            sede: item.sede,
            nombre: item.nombre,
            placa: item.placa,
            descripcion: item.descripcion,
            fecha: item.fecha,
            estado: item.estado,
            responsable: item.Nresponsable,
            // procedencia: item.procedencia,
            // severidad: item.severidad,
            // complejidad: item.complejidad,
            // impacto: item.impacto,
            fecha_solucion: item.fecha_solucion,
            manera_solucion: item.manera_solucion,
          };
        case '7':
          return {
            id: item.id,
            tipo: item.tipo,
            tipoMensaje: item.tipoMensaje,
            fecha: item.fecha,
            telefono: item.telefono,
            mensaje: item.mensaje,
            url_media: item.url_media,
            estado: item.estado,
          };
        default:
          return {}; // Default return value
      }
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

  formatearFecha(fecha: string): string {
    const date = new Date(fecha);
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    return date.toLocaleDateString('es-ES', options).replace(',', '');
  }

  formatearFechaSinHora(fecha: string): string {
    const date = new Date(fecha + 'T00:00:00-05:00'); // Asegurando la zona horaria de Colombia
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'America/Bogota'
    };
    return date.toLocaleDateString('es-ES', options);
  }

  public cargarBase(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Consultar.php", data).subscribe(respuesta => {
      console.log(respuesta);
      this.datos = respuesta;  // Suponiendo que 'respuesta' es un objeto con 'items'

      // Verificar si hay elementos en la propiedad 'items'
      if (this.datos.items && this.datos.items.length > 0) {

        // Actualizamos el ciclo de vida de Angular para asegurar que la tabla se haya renderizado
        this.cdRef.detectChanges();

        // Luego, generamos el Excel
        this.generarExcel();
      } else {
        alert('No hay datos para exportar.');
        this.isLoading = false;
      }
    });
  }
}