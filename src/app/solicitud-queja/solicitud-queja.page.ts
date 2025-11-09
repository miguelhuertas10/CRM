import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { RestService } from '../rest.service';
import { SignaturePadComponent } from '@almothafar/angular-signature-pad';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-solicitud-queja',
  templateUrl: './solicitud-queja.page.html',
  styleUrls: ['./solicitud-queja.page.scss'],
})
export class SolicitudQuejaPage implements OnInit {

  @ViewChild('signature')
  public signaturePad!: SignaturePadComponent;

  public form: FormGroup | any;
  public recursos: any = [];
  public queja: any = [];
  public sedes: any = [];
  public concecutivo: any = [];
  public clasificacion: any = [];
  mostrarPDF = false;
  public file: any;
  public progress = 0;
  public firm: any;

  constructor(private restService: RestService, private formBuilder: FormBuilder, private loadingCtrl: LoadingController) { }

  async showLoading() { // Función que envia una alerta de carga cuando se envia un documento, esto se hace con el fin de evitar que el usuario ejecute otra accion diferente durante el tiempo de carga del documento.
    if(this.form.value.autorizacion == true){
      const loading = await this.loadingCtrl.create({
        message: 'Espere mientras carga el documento...',
      });

      loading.present();
    }
  }


  ngOnInit() {
    this.cargarSedes();
    this.cargarRecursos();
    this.cargarClasificacion();


    let now = new Date();

    this.form = this.formBuilder.group({
      recurso: ['', Validators.required],
      sede: ['', Validators.required],
      nombre: ['', Validators.required],
      documento: ['', Validators.required],
      email: ['', Validators.required],
      telefono: [''],
      celular: ['', Validators.required],
      direccion: [''],
      placa: ['', Validators.required],
      clasificacion: ['', Validators.required],
      descripcion: ['', Validators.required],
      anexos: [''],
      filename: [''],
      autorizacion: [false],
      fecha: [now.toISOString()],
      firma: []
    })
  }

  handleRefresh(event: any) { // Función que permite refrescar la pagina cuando el usuario desplaza la pagina hacia abajo (ratón de mouse o el dedo)
    window.location.reload()
  }

  drawComplete(event: MouseEvent | Touch) {
    // will be notified of szimek/signature_pad's onEnd event
    // console.log('Completed drawing', event);
    // console.log(this.signaturePad.toDataURL());
    this.firm = this.signaturePad.toDataURL()
  }

  clear() {
    this.signaturePad.clear()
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
    }, 3000);
    setTimeout(() => {
      window.location.reload();
    }, 8000);
  }

  capturar(event: any): any {
    const archivoCapturado = event.target.files[0]
    this.extraerBase64(archivoCapturado).then((imagen: any) => {
      this.file = imagen.base;
      this.progress = 1;
      setTimeout(() => {
        this.progress = 0
      }, (event.target.files[0].size / 1000));
    })
    //console.log(this.file)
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

  enviar() {
    this.form.value.firma = this.firm;
    this.form.value.anexos = this.file;
    // this.form.value.clasificacion.forEach((equipo: any) => {
    //   //console.log(equipo);
    // });

    if (this.form.value.autorizacion == true) {
      this.enviarQueja(this.form.value);
      //console.log(this.form.value)
    } else {
      alert("Debe aceptar politica de datos para enviar el formulario")
    }
  }


  public enviarQueja(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Pqrs.php", data).subscribe(respuesta => {
      this.concecutivo = respuesta;
      this.generarPDF();
      //console.log(respuesta)
    })
  }

  public cargarRecursos() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Recursos.php").subscribe(respuesta => {
      this.recursos = respuesta;
      //console.log(respuesta)
    })
  }

  public cargarClasificacion() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Clasificacion.php").subscribe(respuesta => {
      this.clasificacion = respuesta;
      //console.log(respuesta)
    })
  }

  public cargarSedes() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Sedes.php").subscribe(respuesta => {
      this.sedes = respuesta;
      //console.log(respuesta)
    })
  }
}
