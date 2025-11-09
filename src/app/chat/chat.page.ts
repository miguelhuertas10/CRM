import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { RestService } from '../rest.service';
import { GestionCookiesService } from '../gestion-cookies.service';
import { SocketService } from '../socket.service';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IonModal, IonInput } from '@ionic/angular';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: false
})
export class ChatPage implements OnInit {

  @ViewChild(IonModal) modal!: IonModal;
  @ViewChild('scrollChats', { static: false }) private scrollChatsContainer!: ElementRef;
  @ViewChild('scrollMe', { static: false }) private scrollContainer!: ElementRef;

  constructor(private restService: RestService, private coockieService: GestionCookiesService, private socket: SocketService, private changeRef: ChangeDetectorRef, private formBuilder: FormBuilder) { }

  //Valores para hacer filtros dinamicos en onScrollChats
  public filtroFechaVencimiento: boolean = false;
  public filtroMensajeNoLeido: boolean = false;
  public filtroBusquedaVehiculo: boolean = false;

  public numero: any = [];
  public mensaje: any = [];
  public asesor: any = this.coockieService.getUsuario();
  public perfil: any = this.coockieService.getPerfil();
  public contactoSeleccionado: any = [];

  //Varianbles para manejar los mensajes agrupados por fecha
  public mensajesAgrupados: any[] = [];

  public filtros!: FormGroup;

  public mensajeTexto: string = '';
  public filtroVehiculo: string = '';

  private socketEscuchando = false; // <-- evita suscripciones duplicadas
  mostrarEmojis: boolean = false;

  ngOnInit() {

    //Si es administrador el asesor se envia como cadenas vacias para mostrar todos los vehiculos
    if (this.coockieService.getPerfil() != 4) {
      this.asesor = "";
    }

    this.escucharSockets();

    this.cargandoListaChats = true; // Iniciar cargando chats

    const now = new Date();
    const fechaActual = now.toISOString().split('T')[0];

    this.filtros = this.formBuilder.group({
      fechaVencimiento: [fechaActual],
    });

    this.obtenerClientePorFiltro({ asesor: this.asesor, campana: this.coockieService.getCampana(), offset: '0' });

    this.filtroMensajeNoLeido = true;
  }

  handleRefresh(event: any) {
    window.location.reload()
  }

  isModalOpen = false;

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

  cerrar() {
    this.modal.dismiss('cerrar');
    this.isModalOpen = false;
  }

  aplicarFiltro() {

    // Validar que la fecha de vencimiento no esté vacía
    if (this.filtros.value.fechaVencimiento === '') {
      alert("La fecha de vencimiento no puede estar vacía.");
      return;
    }
    // 🔑 Limpiar búsqueda de placa si aplicas filtros de fechas
    this.numero = []; // Limpia la lista de chats
    this.filtroVehiculo = '';

    this.paginacionLista = 0; // Reinicia paginación
    this.noCargarLista = false; // Permite cargar más páginas

    // Actualizar estados de los filtros
    this.filtroFechaVencimiento = true;
    this.filtroBusquedaVehiculo = false;
    this.filtroMensajeNoLeido = false;

    this.obtenerClientePorFiltro({ fechaVencimiento: this.filtros.value.fechaVencimiento, offset: '0', asesor: this.asesor, campana: this.coockieService.getCampana() });
    alert("Se aplico los filtros exitosamente");
    this.cargandoListaChats = true; // Iniciar cargando chats
    this.isModalOpen = false;
  }

  buscarChatNoLeidos() {

    ///// LIMPIAR BUSQUEDA

    this.numero = []; // Limpia la lista de chats
    this.filtroVehiculo = '';

    this.paginacionLista = 0; // Reinicia paginación
    this.noCargarLista = false; // Permite cargar más páginas

    // Actualizar estados de los filtros
    this.filtroMensajeNoLeido = true;
    this.filtroFechaVencimiento = false;
    this.filtroBusquedaVehiculo = false;

    this.obtenerClientePorFiltro({ offset: this.paginacionLista, asesor: this.asesor, campana: this.coockieService.getCampana() });
    alert("Se aplico los filtros exitosamente");
    this.cargandoListaChats = true; // Iniciar cargando chats
    this.isModalOpen = false;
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
  public cargandoMasLista: boolean = false;

  // Variable para controlar si no se deben cargar más mensajes
  public noCargarLista: boolean = false;

  // Variable para controlar la visualizacion del spinner de carga de mensajes
  public cargandoListaChats: boolean = false;

  // Variable para manejar la paginación de mensajes
  paginacionLista: number = 0;

  /**
   * Maneja el evento de scroll en el contenedor de chats.
   * Cuando el usuario llega al final del scroll, verifica si se puede cargar más elementos
   * y actualiza la paginación para solicitar más datos.
   * Aplica filtros según el estado actual de los filtros de vehículo y fechas.
   * 
   * @remarks
   * - Evita cargar más datos si ya se está cargando (`cargandoMasLista`) o si no se debe cargar (`noCargarLista`).
   * - Actualiza el filtro de búsqueda según el vehículo o el rango de fechas seleccionado.
   * - Llama a `obtenerClientePorFiltro` para obtener los datos filtrados.
   */
  onScrollChats() {
    const scrollElement = this.scrollChatsContainer.nativeElement;

    const scrollTop = scrollElement.scrollTop;
    const scrollHeight = scrollElement.scrollHeight;
    const offsetHeight = scrollElement.offsetHeight;

    const atBottom = scrollTop + offsetHeight >= scrollHeight - 20;

    if (atBottom && !this.cargandoMasLista && !this.noCargarLista) {
      this.cargandoMasLista = true;
      this.paginacionLista += 100;

      const filtro: any = { offset: this.paginacionLista, asesor: this.asesor, campana: this.coockieService.getCampana() };

      if (this.filtroBusquedaVehiculo) {

        filtro.vehiculo = this.filtroVehiculo;
        filtro.buscar = ''; // O el valor real

      } else if (this.filtroMensajeNoLeido) {

        filtro.mensajeNoLeido = ''; // O el valor real

      } else {

        filtro.fechaVencimiento = this.filtros.value.fechaVencimiento;
      }

      this.obtenerClientePorFiltro(filtro);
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
      this.cargarMensajesPorNumero({ telefono: this.contactoSeleccionado.telefono, chat: '', offset: this.paginacionMensajes })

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
      if (this.activeChat && this.contactoSeleccionado.telefono === telefono) {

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

  activeChat = false;

  abrirChat(data: any) {

    // Si ya es el chat abierto, no hacer nada
    if (this.contactoSeleccionado?.telefono === data.telefono) {
      this.activeChat = true;
      return;
    }

    this.contactoSeleccionado = data;
    this.paginacionMensajes = 0;
    this.activeChat = true;

    this.noCargarMensajes = false; // Reiniciar la variable de no cargar mensajes para que sigan cargando mensajes
    this.cargandoMas = true;
    this.mensaje = []; // Limpiar mensajes previos
    this.mensajesAgrupados = [];

    if (this.perfil == 4) {

      // Marcar mensajes como leídos si hay mensajes no leídos (nMensaje == 0)
      if (this.contactoSeleccionado.nMensaje == 1) {
        this.marcarChatLeido({ telefono: this.contactoSeleccionado.telefono, marcarLeido: '' });
      }

      // Quitar el icono de no leído en la lista del contacto seleccionado
      const chatIndex = this.numero.findIndex((c: any) => c.telefono === data.telefono);
      if (chatIndex !== -1) {
        this.numero[chatIndex].nMensaje = 0; // Desaparece el icono en la lista
      }
    }

    // Cargar mensajes del contacto seleccionado
    this.cargarMensajesPorNumero(data);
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
      usuario: this.asesor,
    };

    this.enviarMensajePorNumero(data);
    this.mensajeTexto = ''; // Limpiar el campo de entrada después de enviar el mensaje
  }

  buscarChats(data: any) {


    if (!data.vehiculo || data.vehiculo.trim() == '') {
      alert('El campo de búsqueda no puede estar vacío');
      return;
    }

    data.vehiculo = data.vehiculo.trim();
    data.asesor = this.asesor;
    data.campana = this.coockieService.getCampana();
    data.offset = '0'; // Reinicia paginación

    this.numero = [];           // Limpiar lista anterior
    this.paginacionLista = 0;   // Reiniciar paginación
    this.noCargarLista = false; // Permitir scroll infinito

    // Actualizar estados de los filtros
    this.filtroBusquedaVehiculo = true;
    this.filtroFechaVencimiento = false;
    this.filtroMensajeNoLeido = false;

    this.obtenerClientePorFiltro(data);
    this.cargandoListaChats = true;
  }

  volverALista() {
    this.activeChat = false;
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

  public obtenerClientePorFiltro(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Chatbot.php", datos).subscribe(respuesta => {

      // Verificar si la respuesta es un array
      if (Array.isArray(respuesta)) {

        const nuevosNumeros = respuesta; // Invertir el orden de los mensajes

        // Si ya tenías mensajes, agrega los nuevos al inicio
        if (Array.isArray(this.numero) && this.numero.length > 0) {

          // Asegúrate de que los nuevos mensajes no se repitan
          this.numero = [...this.numero, ...nuevosNumeros];

        } else {

          // Si no tenías mensajes, simplemente asigna los nuevos
          this.numero = nuevosNumeros;
        }

      } else {

        if (this.paginacionLista === 0) {
          // Solo vacía la lista si era la primera consulta
          this.numero = [];
        }

        // Marca que no hay más páginas
        this.noCargarLista = true;

      }

      this.cargandoMasLista = false; // Detener el spinner de carga
      this.cargandoListaChats = false; // Detener el spinner de carga

    })
  }

  public buscarNumeroPorPlaca(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Chatbot.php", datos).subscribe(respuesta => {
      // Verificar si la respuesta es un array
      if (Array.isArray(respuesta)) {
        this.numero = respuesta;
      } else {
        this.numero = []; // Vacío para evitar errores
      }

      this.cargandoListaChats = false; // Detener el spinner de carga
    })
  }

  public enviarMensajePorNumero(datos: any) {
    this.restService.post("https://chatbotdiagnostiya.ddns.net/api/enviarMensaje_Texto", datos).subscribe(respuesta => {
    })
  }

  public marcarChatLeido(datos: any) {
    this.restService.post("http://localhost/CRMYABack/Maestros/Chatbot.php", datos).subscribe(respuesta => {
    })
  }

}
