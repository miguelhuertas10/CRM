import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VentasSegurosPage } from './ventas-seguros.page';

describe('VentasSegurosPage', () => {
  let component: VentasSegurosPage;
  let fixture: ComponentFixture<VentasSegurosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(VentasSegurosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
