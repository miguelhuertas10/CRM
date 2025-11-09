import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DatosMaestrosPage } from './datos-maestros.page';

describe('DatosMaestrosPage', () => {
  let component: DatosMaestrosPage;
  let fixture: ComponentFixture<DatosMaestrosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(DatosMaestrosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
