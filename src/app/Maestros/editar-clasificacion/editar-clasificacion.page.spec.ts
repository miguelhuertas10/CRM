import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarClasificacionPage } from './editar-clasificacion.page';

describe('EditarClasificacionPage', () => {
  let component: EditarClasificacionPage;
  let fixture: ComponentFixture<EditarClasificacionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(EditarClasificacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
