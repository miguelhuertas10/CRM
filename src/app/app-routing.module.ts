import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AccesoGuard } from './acceso.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'inicio',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'asignar-vehiculos',
    loadChildren: () => import('./asignar-vehiculos/asignar-vehiculos.module').then( m => m.AsignarVehiculosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'gestionar',
    loadChildren: () => import('./gestionar/gestionar.module').then( m => m.GestionarPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'gestion',
    loadChildren: () => import('./gestion/gestion.module').then( m => m.GestionPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'crear-vehiculo',
    loadChildren: () => import('./crear-vehiculo/crear-vehiculo.module').then( m => m.CrearVehiculoPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'select-campana',
    loadChildren: () => import('./select-campana/select-campana.module').then( m => m.SelectCampanaPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cambio-clave',
    loadChildren: () => import('./cambio-clave/cambio-clave.module').then( m => m.CambioClavePageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'seguros',
    loadChildren: () => import('./seguros/seguros.module').then( m => m.SegurosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'gestion-seguros',
    loadChildren: () => import('./gestion-seguros/gestion-seguros.module').then( m => m.GestionSegurosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'pendientes',
    loadChildren: () => import('./pendientes/pendientes.module').then( m => m.PendientesPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'informes',
    loadChildren: () => import('./informes/informes.module').then( m => m.InformesPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'consultas',
    loadChildren: () => import('./consultas/consultas.module').then( m => m.ConsultasPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cargue-marketing',
    loadChildren: () => import('./MasterCargues/cargue-marketing/cargue-marketing.module').then( m => m.CargueMarketingPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cargue-vehiculos',
    loadChildren: () => import('./MasterCargues/cargue-vehiculos/cargue-vehiculos.module').then( m => m.CargueVehiculosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'recordatorios-seg',
    loadChildren: () => import('./recordatorios-seg/recordatorios-seg.module').then( m => m.RecordatoriosSegPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'ventas-seguros',
    loadChildren: () => import('./ventas-seguros/ventas-seguros.module').then( m => m.VentasSegurosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'PQRS',
    loadChildren: () => import('./solicitud-queja/solicitud-queja.module').then( m => m.SolicitudQuejaPageModule)
  },
  {
    path: 'sede',
    loadChildren: () => import('./Maestros/sede/sede.module').then( m => m.SedePageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'editar-sede',
    loadChildren: () => import('./Maestros/editar-sede/editar-sede.module').then( m => m.EditarSedePageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'datos-maestros',
    loadChildren: () => import('./datos-maestros/datos-maestros.module').then( m => m.DatosMaestrosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'clasificacion',
    loadChildren: () => import('./Maestros/clasificacion/clasificacion.module').then( m => m.ClasificacionPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'editar-clasificacion',
    loadChildren: () => import('./Maestros/editar-clasificacion/editar-clasificacion.module').then( m => m.EditarClasificacionPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'recursos',
    loadChildren: () => import('./Maestros/recursos/recursos.module').then( m => m.RecursosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'editar-recursos',
    loadChildren: () => import('./Maestros/editar-recursos/editar-recursos.module').then( m => m.EditarRecursosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'consultas-quejas',
    loadChildren: () => import('./consultas-quejas/consultas-quejas.module').then( m => m.ConsultasQuejasPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'gestion-pqrs',
    loadChildren: () => import('./gestion-pqrs/gestion-pqrs.module').then( m => m.GestionPqrsPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'quejas',
    loadChildren: () => import('./quejas/quejas.module').then( m => m.QuejasPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'usuario',
    loadChildren: () => import('./Maestros/usuario/usuario.module').then( m => m.UsuarioPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'editar-usuario',
    loadChildren: () => import('./Maestros/editar-usuario/editar-usuario.module').then( m => m.EditarUsuarioPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'renovacion-sede',
    loadChildren: () => import('./renovacion-sede/renovacion-sede.module').then( m => m.RenovacionSedePageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cargar-contactos',
    loadChildren: () => import('./MasterCargues/cargar-contactos/cargar-contactos.module').then( m => m.CargarContactosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'auto-asignacion',
    loadChildren: () => import('./auto-asignacion/auto-asignacion.module').then( m => m.AutoAsignacionPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'campanas',
    loadChildren: () => import('./Maestros/campanas/campanas.module').then( m => m.CampanasPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'editar-campana',
    loadChildren: () => import('./Maestros/editar-campana/editar-campana.module').then( m => m.EditarCampanaPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cargue-campana',
    loadChildren: () => import('./MasterCargues/cargue-campana/cargue-campana.module').then( m => m.CargueCampanaPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'validar-placa',
    loadChildren: () => import('./validar-placa/validar-placa.module').then( m => m.ValidarPlacaPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'chat',
    loadChildren: () => import('./chat/chat.module').then( m => m.ChatPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cargues',
    loadChildren: () => import('./cargues/cargues.module').then( m => m.CarguesPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'actualizacion-vehiculos',
    loadChildren: () => import('./MasterCargues/actualizacion-vehiculos/actualizacion-vehiculos.module').then( m => m.ActualizacionVehiculosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'actualizacion-clientes',
    loadChildren: () => import('./MasterCargues/actualizacion-clientes/actualizacion-clientes.module').then( m => m.ActualizacionClientesPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'perfiles',
    loadChildren: () => import('./Maestros/perfiles/perfiles.module').then( m => m.PerfilesPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'editar-perfiles',
    loadChildren: () => import('./Maestros/editar-perfiles/editar-perfiles.module').then( m => m.EditarPerfilesPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'masivos',
    loadChildren: () => import('./masivos/masivos.module').then( m => m.MasivosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cargue-resultados',
    loadChildren: () => import('./MasterCargues/cargue-resultados/cargue-resultados.module').then( m => m.CargueResultadosPageModule),
    canActivate: [AccesoGuard]
  },
  {
    path: 'cargue-tipos',
    loadChildren: () => import('./MasterCargues/cargue-tipos/cargue-tipos.module').then( m => m.CargueTiposPageModule),
    canActivate: [AccesoGuard]
  }








];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
