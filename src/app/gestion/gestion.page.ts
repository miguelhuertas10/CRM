import { Component, ElementRef, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { RestService } from '../rest.service';
import { SocketService } from '../socket.service';
import { IonModal } from '@ionic/angular';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GestionCookiesService } from '../gestion-cookies.service';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-gestion',
  templateUrl: './gestion.page.html',
  styleUrls: ['./gestion.page.scss'],
})
export class GestionPage implements OnInit {
  @ViewChild(IonModal) modal: IonModal | any;
  @ViewChild('scrollMe', { static: false }) private scrollContainer!: ElementRef;

  // Variables para manejar los mensajes y chats de WhatsApp
  public numero: any = [];
  public mensaje: any = [];

  //Varianbles para manejar los mensajes agrupados por fecha
  public mensajesAgrupados: any[] = [];

  public filtros!: FormGroup;

  public mensajeTexto: string = '';

  private socketEscuchando = false; // <-- evita suscripciones duplicadas
  mostrarEmojis: boolean = false;

  isModalOpen = false;
  isModalOpenC = false;
  isModalOpenCU = false;
  isModalOpen_Whatsapp = false;

  public gestion: FormGroup | any;
  public cliente: FormGroup | any;
  public wsActivo: FormGroup | any;
  //public clienteU: FormGroup | any;

  public placa: any = this.coockieService.getPlaca();
  public vehiculos: any = [];
  public clientes: any = [];
  public gestiones: any = [];
  public negociaciones: any = [];
  public acciones: any = [];
  public tiporev: any = [];
  public acompanamiento: any = [];
  public motivos: any = [];

  public perfil: any = this.coockieService.getPerfil();

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private formBuilder: FormBuilder, private route: Router, private socket: SocketService, private changeRef: ChangeDetectorRef) { }

  ngOnInit() {

    this.escucharSockets();

    this.cargarDatos({ 'placa': this.placa })
    this.cargarAcciones({ 'clase': '=' })
    this.cargarTipoRev()
    this.cargarAcompanamiento()
    this.cargarMotivos()

    // this.route.events.subscribe((event) => {
    //   if (event instanceof NavigationEnd) {
    //     if (this.route.url!= '/gestion') {
    //       setTimeout(() => {
    //         window.location.reload();
    //       }, 500); 
    //     }
    //   }
    // });

    //this.generarform()
  }

  generarform() {
    let now = new Date();

    //console.log(this.vehiculos[0].idvehiculo)

    this.gestion = this.formBuilder.group({
      vehiculo: [this.placa],
      cliente: [''],
      fecha_gestion: [''],
      fecha_negociacion: [now.toISOString()],
      usuario: [this.coockieService.getUsuario()],
      acompanamiento: [''],
      revision: [''],
      servicio: [this.vehiculos[0].idservicio],
      tvehiculo: [this.vehiculos[0].idvehiculo],
      accion: [''],
      observacion: [''],
      motivo: [''],
      fecha_revision: [''],
      CDA: [''],
    })
  }

  generarformC() {
    this.cliente = this.formBuilder.group({
      cedula: [''],
      cliente: [''],
      celular1: [''],
      celular2: [''],
      email: [''],
      placa: [this.placa],
      // insidencia: [''],

    })
  }

  generarformCU(dato: any, tipoI: any) {
    this.cliente = this.formBuilder.group({
      // cedula: [dato.cliente],
      // cliente: [dato.nombre],
      // celular1: [dato.celular1],
      // celular2: [dato.celular2],
      // email: [dato.email],
      // nacimiento: [],
      placa: [this.placa],
      insidencia: [''],
      cedula: [dato.cliente],
      tipo: [tipoI],
      usuario: [this.coockieService.getUsuario()],
    })
  }

  generarformWsActivo(dato: any, wsActivo: any) {
    this.wsActivo = this.formBuilder.group({
      vehiculo: [this.placa],
      cliente: [dato.cliente],
      wsActivo: [wsActivo],
    })
  }

  setOpen(isOpen: boolean) {
    this.generarform()

    this.isModalOpen = isOpen;
  }

  setOpenC(isOpen: boolean) {
    this.generarformC()

    this.isModalOpenC = isOpen;
  }

  setOpenCU(isOpen: boolean, dato: any) {
    this.generarformCU(dato, 1)

    this.isModalOpenCU = isOpen;
  }

  setOpenCV(isOpen: boolean, dato: any) {
    this.generarformCU(dato, 2)

    this.isModalOpenCU = isOpen;
  }

  confirm() {
    this.isModalOpen = false
    this.isModalOpenC = false
    this.isModalOpenCU = false
  }

  enviar() {
    let now = new Date();
    this.isModalOpen = false

    this.gestion.value.fecha_gestion = now.toISOString()

    console.log(this.gestion.value)
    this.cargarGestion(this.gestion.value)

    // this.route.navigate(['auto-asignacion']);
  }

  crear() {
    console.log(this.cliente.value)

    this.cargarClientes(this.cliente.value)
  }

  actualizar() {
    console.log(this.cliente.value)

    this.cargarClientes(this.cliente.value)

    this.confirm()
  }

  estado(data: any) {
    this.cargarGestion({ id: data })
  }

  efectivo(data: any) {
    if (data.efectividad == 1) {
      data.efectividad = 0
    } else {
      data.efectividad = 1
    }
    data.placa = this.placa

    this.cargarClientes(data)
  }

  ActualizarNumeroActivo(data: any, wsActivo: string) {

    this.generarformWsActivo(data, wsActivo)
    this.actualizarWsActivo(this.wsActivo.value)

    console.log(this.wsActivo.value)

    // 🔴 actualizar el estado local inmediatamente
    data.wsActivo = Number(wsActivo);

  }

  ////// CODIGO PARA MANEJAR LOS PANELES DE WHATSAPP //////

  // Variable para guardar los datos del contacto seleccionado para WhatsApp
  public datoNumberWhatsapp: any = null;

  public setOpen_Whatsapp(isOpen: boolean, data: any) {

    // Clonar el objeto y agregar el número con prefijo
    this.datoNumberWhatsapp = {
      ...data,
      celular1: `57${data.celular1}`
    };

    // Reiniciar variables de paginación y carga
    this.paginacionMensajes = 0;

    // Reiniciar la variable de no cargar mensajes para que sigan cargando mensajes
    this.noCargarMensajes = false;
    this.cargandoMas = true;

    // Limpiar mensajes previos
    this.mensaje = [];
    this.mensajesAgrupados = [];

    if (this.perfil == 4) {

      // Marcar mensajes como leídos si hay mensajes no leídos (nMensaje == 0)
      if (this.datoNumberWhatsapp.nMensaje == 1) {
        this.marcarChatLeido({ telefono: this.datoNumberWhatsapp.celular1, marcarLeido: '' });

        // 🔴 actualizar el estado local para que desaparezca el badge
        this.datoNumberWhatsapp.nMensaje = 0;
        data.nMensaje = 0; // <- MUY IMPORTANTE para que también se refleje en la lista
      }

    }

    this.cargarMensajesPorNumero({ telefono: this.datoNumberWhatsapp.celular1, chat: '', offset: this.paginacionMensajes });

    this.isModalOpen_Whatsapp = isOpen;

  }

  public cerrarChat_Whatsapp() {
    this.isModalOpen_Whatsapp = false;
  }

  agruparMensajes() {
    const agrupados: { [fecha: string]: any[] } = {};
    for (const msg of this.mensaje) {
      const fecha = new Date(msg.fecha);
      const claveFecha = this.obtenerFechaGrupo(fecha);

      if (!agrupados[claveFecha]) agrupados[claveFecha] = [];
      agrupados[claveFecha].push(msg);
    }

    const clavesOrdenadas = Object.keys(agrupados).sort((a, b) => {
      const fa = new Date(agrupados[a][0].fecha).getTime();
      const fb = new Date(agrupados[b][0].fecha).getTime();
      return fa - fb;
    });

    this.mensajesAgrupados = clavesOrdenadas.map(key => ({
      key,
      value: agrupados[key]
    }));
  }

  obtenerFechaGrupo(fecha: Date): string {
    const hoy = new Date();
    const ayer = new Date();
    ayer.setDate(hoy.getDate() - 1);

    const soloFecha = fecha.toISOString().split('T')[0];
    const soloHoy = hoy.toISOString().split('T')[0];
    const soloAyer = ayer.toISOString().split('T')[0];

    if (soloFecha === soloHoy) return 'Hoy';
    if (soloFecha === soloAyer) return 'Ayer';

    return fecha.toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  scrollToBottom(): void {
    try {
      setTimeout(() => {
        this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
      }, 50); // Espera breve para que se rendericen los mensajes
    } catch (err) {
    }
  }

  // Variable para controlar la carga de más mensajes
  public cargandoMas: boolean = false;

  // Variable para controlar si no se deben cargar más mensajes
  public noCargarMensajes: boolean = false;

  // Variable para controlar la visualizacion del spinner de carga de mensajes
  public cargandoChats: boolean = false;

  // Variable para manejar la paginación de mensajes
  paginacionMensajes: number = 0;

  // Método para manejar el scroll y cargar más mensajes
  onScroll() {

    const scrollElement = this.scrollContainer.nativeElement;

    // Detectar si llegó cerca del top (puedes ajustar el umbral)
    if (scrollElement.scrollTop < 50 && !this.cargandoMas && !this.noCargarMensajes) {

      //Poner como verdadero la variable cargandoMas para que pueda volver a cargar
      this.cargandoMas = true;

      // Cargar más mensajes agregando 100 más a la paginación (offset)
      this.paginacionMensajes += 100;

      // Llamar al método para cargar mensajes
      this.cargarMensajesPorNumero({ telefono: this.datoNumberWhatsapp.celular1, chat: '', offset: this.paginacionMensajes })

    }
  }

  escucharSockets() {
    if (this.socketEscuchando) return;
    this.socketEscuchando = true;

    this.socket.on('mensaje_nuevo', (data: any) => {
      const telefono = data.telefono;

      // 🔄 --- DESACTIVADO: Actualizar último mensaje en lista de chats ---
      /*
      const index = this.numero.findIndex((n: any) => n.telefono === telefono);
  
      if (index !== -1) {
        // Actualiza el mensaje y mueve el chat al inicio de la lista
        const actualizado = { ...this.numero[index], mensaje: data.mensaje };
        this.numero.splice(index, 1); // eliminar
        this.numero.unshift(actualizado); // agregar al inicio
      } else {
        // Es un nuevo chat, agrégalo al inicio
        const nuevoChat = { telefono: telefono, mensaje: data.mensaje };
        this.numero.unshift(nuevoChat);
      }
      */

      // ✅ Si el chat está abierto, agregar el mensaje
      if (this.datoNumberWhatsapp.celular1 === telefono) {

        // Agregar el mensaje al historial
        this.mensaje.push(data);
        this.mensaje.sort((a: any, b: any) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());
        this.agruparMensajes(); // Agrupar mensajes por fecha
        this.changeRef.detectChanges();

        if (data.tipo === 'enviado') {
          this.scrollToBottom();
        }
      }
    });

    this.socket.on('estado_actualizado', (data: any) => {

      // Actualizar estado del mensaje si existe en el historial actual
      const mensajeActual = this.mensaje.find((m: any) => m.id_mensaje === data.id_mensaje);
      if (mensajeActual) {
        if (data.estado !== undefined) mensajeActual.estado = data.estado;
        if (data.fecha) mensajeActual.fecha = data.fecha;
      }
    });
  }

  agregarEmoji(event: any) {
    const emoji = event.detail.unicode;
    this.mensajeTexto = (this.mensajeTexto || '') + emoji;
  }

  limpiarMensaje(mensaje: string): string {
    return mensaje.replace(/\n/g, ' ');
  }

  formatearHora(fecha: string): string {
    const date = new Date(fecha);

    const fechaFormateada = date.toLocaleDateString('es-CO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const horaFormateada = date.toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    return `${fechaFormateada} ${horaFormateada}`;
  }

  enviarMensaje(data: any) {

    // Validar que el campo de mensaje no esté vacío
    if (!this.mensajeTexto.trim()) {
      alert('Por favor, ingrese un mensaje antes de enviarlo.');
      return;
    }

    // Agregar el campo tipo al objeto data
    data = {
      ...data,
      usuario: this.coockieService.getUsuario(),
    };

    this.enviarMensajePorNumero(data);
    this.mensajeTexto = ''; // Limpiar el campo de entrada después de enviar el mensaje

  }

  public cargarMensajesPorNumero(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Chatbot.php", datos).subscribe(respuesta => {

      const scrollElement = this.scrollContainer.nativeElement;

      //altura del contenedor ANTES de agregar mensajes
      const prevHeight = scrollElement.scrollHeight;

      // Verificar si la respuesta es un array 
      if (Array.isArray(respuesta)) {

        const nuevosMensajes = respuesta.reverse(); // Invertir el orden de los mensajes

        // Si ya tenías mensajes, agrega los nuevos al inicio
        if (Array.isArray(this.mensaje) && this.mensaje.length > 0) {

          // Asegúrate de que los nuevos mensajes no se repitan
          this.mensaje = [...nuevosMensajes, ...this.mensaje];

        } else {

          // Si no tenías mensajes, simplemente asigna los nuevos
          this.mensaje = nuevosMensajes;
        }

        this.agruparMensajes();

        //Detectar cambios para que Angular actualice la vista
        this.changeRef.detectChanges();

        // 👇 Solo haces scroll al final si es la primera carga
        if (this.paginacionMensajes === 0) {

          setTimeout(() => {
            this.scrollToBottom();
          }, 100);

        } else {
          // 🟢 2️⃣ Calcular la nueva altura y compensar
          const newHeight = scrollElement.scrollHeight;
          scrollElement.scrollTop = scrollElement.scrollTop = newHeight - prevHeight;
        }

      } else {
        this.mensaje = []; // Vacío para evitar errores
        this.noCargarMensajes = true;
      }

      // 👇🏼 Aquí liberas el bloqueo
      this.cargandoMas = false;

    });
  }

  public enviarMensajePorNumero(datos: any) {
    this.restService.post("https://chatbotdiagnostiya.ddns.net/api/enviarMensaje_Texto", datos).subscribe(respuesta => {
    })
  }

  public marcarChatLeido(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Chatbot.php", datos).subscribe(respuesta => {
    })
  }

  public actualizarWsActivo(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Chatbot.php", datos).subscribe(respuesta => {
    })
  }

  public cargarDatos(data: any) {
    console.log(data)
    this.restService.post("http://localhost/CRMYABack/Maestros/Vehiculos.php", data).subscribe(respuesta => {
      let dato: any = respuesta
      console.log(respuesta)
      this.vehiculos = dato.vehiculos
      this.clientes = dato.clientes
      this.gestiones = dato.gestiones
      this.negociaciones = dato.negociaciones
    })
  }

  public cargarAcciones(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Acciones.php", data).subscribe(respuesta => {
      this.acciones = respuesta
    })
  }

  public cargarTipoRev() {
    this.restService.get("http://localhost/CRMYABack/Maestros/TipoRevision.php").subscribe(respuesta => {
      this.tiporev = respuesta
      //console.log(respuesta)
    })
  }

  public cargarMotivos() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Motivos.php").subscribe(respuesta => {
      this.motivos = respuesta
      //console.log(respuesta)
    })
  }

  public cargarGestion(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Gestion.php", data).subscribe(respuesta => {
      this.cargarDatos({ 'placa': this.placa })
      //window.location.reload()
    })
  }

  public cargarAcompanamiento() {
    this.restService.get("http://localhost/CRMYABack/Maestros/Acompanamiento.php").subscribe(respuesta => {
      this.acompanamiento = respuesta
      //console.log(respuesta)
    })
  }

  public cargarClientes(data: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Clientes.php", data).subscribe(respuesta => {
      this.cargarDatos({ 'placa': this.placa })
      //window.location.reload()
    })
  }
}
