import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SolicitudQuejaPage } from './solicitud-queja.page';

describe('SolicitudQuejaPage', () => {
  let component: SolicitudQuejaPage;
  let fixture: ComponentFixture<SolicitudQuejaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SolicitudQuejaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
