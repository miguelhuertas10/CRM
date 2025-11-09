import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ValidarPlacaPage } from './validar-placa.page';

describe('ValidarPlacaPage', () => {
  let component: ValidarPlacaPage;
  let fixture: ComponentFixture<ValidarPlacaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ValidarPlacaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
