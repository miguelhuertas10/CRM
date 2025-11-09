import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActualizacionVehiculosPage } from './actualizacion-vehiculos.page';

describe('ActualizacionVehiculosPage', () => {
  let component: ActualizacionVehiculosPage;
  let fixture: ComponentFixture<ActualizacionVehiculosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ActualizacionVehiculosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
