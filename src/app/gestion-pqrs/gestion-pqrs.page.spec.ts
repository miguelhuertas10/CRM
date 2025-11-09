import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GestionPqrsPage } from './gestion-pqrs.page';

describe('GestionPqrsPage', () => {
  let component: GestionPqrsPage;
  let fixture: ComponentFixture<GestionPqrsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GestionPqrsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
