import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GestionSegurosPage } from './gestion-seguros.page';

describe('GestionSegurosPage', () => {
  let component: GestionSegurosPage;
  let fixture: ComponentFixture<GestionSegurosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GestionSegurosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
