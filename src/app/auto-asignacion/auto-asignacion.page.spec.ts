import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AutoAsignacionPage } from './auto-asignacion.page';

describe('AutoAsignacionPage', () => {
  let component: AutoAsignacionPage;
  let fixture: ComponentFixture<AutoAsignacionPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AutoAsignacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
