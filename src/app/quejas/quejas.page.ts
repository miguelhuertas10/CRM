import { Component, OnInit, ViewChild } from '@angular/core';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { IonModal, LoadingController } from '@ionic/angular';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { id } from '@swimlane/ngx-datatable';
import { SignaturePadComponent } from '@almothafar/angular-signature-pad';

@Component({
  selector: 'app-quejas',
  templateUrl: './quejas.page.html',
  styleUrls: ['./quejas.page.scss'],
})
export class QuejasPage implements OnInit {

  @ViewChild(IonModal) modal: IonModal | any;

  isModalOpen = false;
  isModalOpen1 = false;
  isModalOpenC = false;

  public signaturePad!: SignaturePadComponent;
  public placa: any = this.coockieService.getPlaca();
  public val: any;
  public vehiculos: any = [];
  public quejasPqrs: any = [];
  public clientes: any = [];
  public gestiones: any = [];
  public negociaciones: any = [];
  public quejas: any = [];
  public quejasPqr: any = [];
  public solucion: any = [];
  // public tipos: any = [];
  public clasificaciones: any = [];
  // public acciones: any = [];
  public info: any;
  mostrarPDF = false;
  public asesor = this.coockieService.getAsesor();

  public gestion: FormGroup | any;
  public cliente: FormGroup | any;
  public Quejas: FormGroup | any;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private formBuilder: FormBuilder, private route: Router, private loadingCtrl: LoadingController) { }

  async showLoading() { // Función que envia una alerta de carga cuando se envia un documento, esto se hace con el fin de evitar que el usuario ejecute otra accion diferente durante el tiempo de carga del documento.
      const loading = await this.loadingCtrl.create({
        message: 'Espere mientras carga el documento...',
      });
  
      loading.present();
  }

  ngOnInit() {
    // this.cargarPqrsP()
    this.cargarDatos({'placa': this.placa})
    //this.cargarPqr({'placa': this.placa})
    // this.cargarTipos()
    this.route.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (this.route.url!= '/quejas') {
          setTimeout(() => {
            window.location.reload();
          }, 500); 
        }
      }
    });
  }

  generarform(dato : any){
    let now = new Date();

    this.gestion = this.formBuilder.group({
      id: [dato.id],
      placa: [this.placa],
      procediente: [false],
      razon: [''],
      severidad: ['',Validators.required],
      complejidad: ['',Validators.required],
      impacto: ['',Validators.required],
      informacion_adicional: [''],
      solucion: [false],
      cual: [''],
      solicitud_correctiva: [false],
      numero_correctiva: [''],
      fecha_solucion: [now.toISOString()],
      costo: [''],
      manera_solucion: [''],
      responsable_solucion: [this.coockieService.getUsuario()],
      estado: [1],
    })
  }

  generarQuejas(dato : any){

    this.Quejas = this.formBuilder.group({
      id: [dato.id],
      placa: [dato.placa],
      procediente: [dato.procediente],
      razon: [dato.razon],
      severidad: [dato.severidad],
      complejidad: [dato.complejidad],
      impacto: [dato.impacto],
      informacion_adicional: [dato.informacion_adicional],
      solucion: [dato.solucion],
      cual: [dato.cual],
      solicitud_correctiva: [dato.solicitud_correctiva],
      numero_correctiva: [dato.numero_correctiva],
      fecha_solucion: [dato.fecha_solucion],
      manera_solucion: [dato.manera_solucion],
      responsable_solucion: [dato.responsable_solucion],
      estado: [dato.estado],
    })
  }

  generarPDF() {
    this.mostrarPDF = true;

    setTimeout(() => {
      var doc = new jsPDF('p', 'pt', 'legal');

      let contenido: any = document.getElementById('pdfTable');

      contenido.style.width = '920px';

      let options = {
        scale: 1,
        useCORS: true,
        logging: false
      };

      html2canvas(contenido, options).then((canvas) => {
        let imgData = canvas.toDataURL('image/png');

        let imgWidth = 580;
        let imgHeight = (imgWidth * canvas.height) / canvas.width;

        let totalPages = Math.ceil(imgHeight / doc.internal.pageSize.height);

        function agregarPagina(pageNumber: number) {
          if (pageNumber > 1) {
            doc.addPage();
          }
          let pageHeight = doc.internal.pageSize.height;
          let y = -pageHeight * (pageNumber - 1);
          doc.addImage(imgData, 'PNG', 10, y + 10, imgWidth, imgHeight);
        }
        for (let i = 1; i <= totalPages; i++) {
          agregarPagina(i);
        }
        doc.save('pqrs');
        this.mostrarPDF = false; 
      });
    }, 1000);
     setTimeout(() => {
      window.location.reload();
    }, 8000); 
  }

  drawComplete(event: MouseEvent | Touch) {
    this.quejas[0].firma = this.signaturePad.toDataURL()
  }

  clear(){
    this.signaturePad.clear()
  }

  download(dato : any){ // Función que permite descargar el archivo guardado en formato pdf, cuando el usuario seleccione en el historial(documentos o anexos) un archivo y le de click en descarga ejecuta la función.
    let link = document.createElement("a")
    link.href = dato.anexos
    link.download = "document"
    link.click()
    link.remove()
  }

  generarformC(){
    this.cliente = this.formBuilder.group({
      cedula: [''],
      cliente: [''],
      celular1: [''],
      celular2: [''],
      email: [''],
      placa: [this.placa]
    })
  }

  // valreq(){
  //   // this.cargarAcciones(this.gestion.value)
  //   this.val = true
  // }

  setOpen(isOpen: boolean, dato: any) {
    this.generarform(dato)
    this.isModalOpen = isOpen;
    this.quejasPqr = dato
    this.cargarClasificaciones();
    //console.log(this.quejasPqr);
  }

  setOpen1(isOpen: boolean, dato: any) {
    this.generarQuejas(dato)
    this.solucion = this.Quejas.value
    this.isModalOpen1 = isOpen;
     console.log(dato)
  }

  setOpenC(isOpen: boolean) {
    this.generarformC()

    this.isModalOpenC = isOpen;
  }

  confirm(){
    this.isModalOpen = false
    this.isModalOpen1 = false;
    this.isModalOpenC = false
  }

  enviar(){
    let now = new Date();
    this.gestion.value.fecha_gestion = now

    this.solucion = this.gestion.value

    //this.cargarGestion(this.gestion.value)
    this.enviarQueja(this.gestion.value)
    this.generarPDF();
    //console.log(this.gestion.value)
  }

  crear(){
    this.cargarClientes(this.cliente.value)
  }

  public cargarDatos(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe( respuesta => {
      let dato: any = respuesta
      this.vehiculos = dato.vehiculos
      this.clientes = dato.clientes
      this.gestiones = dato.gestiones
      this.negociaciones = dato.negociaciones
      this.quejas = dato.quejas
      this.quejasPqr = dato.quejas[0]
      console.log(respuesta)
    })
  }

  // public cargarPqr(data: any) {
  //   this.restService.post("http://localhost/CRMYABack/Maestros/Pqrs.php", data).subscribe( respuesta => {
  //     this.quejasPqrs = respuesta
  //     console.log(this.quejasPqrs)
  //   })
  // }

  // public cargarPqrsP() {
  //   this.restService.get("http://localhost/CRMYABack/Maestros/Pqrs.php").subscribe( respuesta => {
  //     //this.quejasPqrs = respuesta
  //     console.log(respuesta)
  //   })
  // }

  // public cargarTipos() {
  //   this.restService.get("http://localhost/CRMYABack/Maestros/Acciones.php").subscribe( respuesta => {
  //     this.tipos = respuesta
  //     //console.log(respuesta)
  //   })
  // }

  // public cargarAcciones(data: any) {
  //   this.restService.post("http://localhost/CRMYABack/Maestros/Acciones.php", data).subscribe( respuesta => {
  //     this.acciones = respuesta
  //     //console.log(respuesta)
  //   })
  // }

  // public cargarGestion(data: any) {
  //   this.restService.post("http://localhost/CRMYABack/Maestros/Gestion.php", data).subscribe( respuesta => {
  //     //window.location.reload()
  //   })
  // }

  public cargarClientes(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Clientes.php", data).subscribe( respuesta => {
      //window.location.reload()
    })
  }

  public enviarQueja(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Pqrs.php", data).subscribe( respuesta => {

    })
  }

  public cargarClasificaciones(datos: any = {clasificacionPqr: this.quejasPqr.id}) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Pqrs.php", datos).subscribe( respuesta => {
      this.clasificaciones = respuesta
      console.log(respuesta)
    })
  }

}
