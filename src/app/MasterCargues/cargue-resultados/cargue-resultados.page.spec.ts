import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CargueResultadosPage } from './cargue-resultados.page';

describe('CargueResultadosPage', () => {
  let component: CargueResultadosPage;
  let fixture: ComponentFixture<CargueResultadosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CargueResultadosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
