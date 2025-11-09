import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActualizacionClientesPage } from './actualizacion-clientes.page';

describe('ActualizacionClientesPage', () => {
  let component: ActualizacionClientesPage;
  let fixture: ComponentFixture<ActualizacionClientesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ActualizacionClientesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
