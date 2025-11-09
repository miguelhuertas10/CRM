import { Injectable } from '@angular/core';
import { jwtDecode } from "jwt-decode";
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class GestionCookiesService {

  private coockie = this.coockieService.get('tocken');
  private coockieCheck: Boolean = this.coockieService.check('tocken');
  private decode: any = [];

  constructor(private coockieService: CookieService) { }

  public setTocken(tocken: any){
    this.coockieService.set('tocken', tocken, 1, '/');
  }

  public setPlaca(data: any){
    this.coockieService.set('placa', data, 1, '/');
  }

  //
  public setPlacaF(data: any){
    this.coockieService.set('placaF', data, 1, '/');
  }

  public setFecha(data: any){
    this.coockieService.set('fecha', data, 1, '/');
  }

  public setAsesorF(data: any){
    this.coockieService.set('asesorF', data, 1, '/');
  }

  public setOrigen(data: any){
    this.coockieService.set('origen', data, 1, '/');
  }

  public setEstado(data: any){
    this.coockieService.set('estado', data, 1, '/');
  }

  public setFiltro(data: any){
    this.coockieService.set('filtro', data, 1, '/');
  }
  //

  public setCampana(data: any){
    this.coockieService.set('campana', data, 1, '/');
  }

  // public setEstado(data: any){
  //   this.coockieService.set('campana', data, 1, '/');
  // }

  public setCampanaIni(data: any){
    this.decode = jwtDecode(data);
    this.coockieService.set('campana', this.decode.campana, 1, '/');
  }
  

  public getPlaca(){
    return this.coockieService.get('placa');
  }
  //
  public getFiltro(){
    return this.coockieService.get('filtro');
  }

  public getPlacaF(){
    return this.coockieService.get('placaF');
  }

  public getAsesorF(){
    return this.coockieService.get('asesorF');
  }

  public getFecha(){
    return this.coockieService.get('fecha');
  }

  public getOrigen(){
    return this.coockieService.get('origen');
  }
  //

  public getTocken(){
    return this.coockieService.get('tocken');
  }

  public getCampana(){
    return this.coockieService.get('campana');
  }

  public getEstado(){
    return this.coockieService.get('estado');
  }

  public getAccess(){
    if (this.coockieCheck){
      return true;
    }else{
      return false;
    }
  }

  public getUsuario(){
    if (this.coockieCheck){
      this.decode = jwtDecode(this.coockie)
    }
    return this.decode.usuario;
  }

  public getPerfil(){
    if (this.coockieCheck){
      this.decode = jwtDecode(this.coockie)
    }
    return this.decode.perfil;
  }

  public getTime(){
    if (this.coockieCheck){
      this.decode = jwtDecode(this.coockie)
    }
    return this.decode.timelimit;
  }

  public getAsesor(){
    if (this.coockieCheck){
      this.decode = jwtDecode(this.coockie)
    }
    return this.decode.asesor;
  }


  public setLogOut(){
    this.coockieService.deleteAll()
  }
}
