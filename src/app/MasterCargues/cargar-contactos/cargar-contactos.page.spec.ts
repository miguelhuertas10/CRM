import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CargarContactosPage } from './cargar-contactos.page';

describe('CargarContactosPage', () => {
  let component: CargarContactosPage;
  let fixture: ComponentFixture<CargarContactosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CargarContactosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
