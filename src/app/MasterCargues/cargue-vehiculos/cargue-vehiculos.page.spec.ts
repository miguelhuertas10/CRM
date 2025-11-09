import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CargueVehiculosPage } from './cargue-vehiculos.page';

describe('CargueVehiculosPage', () => {
  let component: CargueVehiculosPage;
  let fixture: ComponentFixture<CargueVehiculosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CargueVehiculosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
