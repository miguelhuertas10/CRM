import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AsignarVehiculosPage } from './asignar-vehiculos.page';

describe('AsignarVehiculosPage', () => {
  let component: AsignarVehiculosPage;
  let fixture: ComponentFixture<AsignarVehiculosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AsignarVehiculosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
