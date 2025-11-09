import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarSedePage } from './editar-sede.page';

describe('EditarSedePage', () => {
  let component: EditarSedePage;
  let fixture: ComponentFixture<EditarSedePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(EditarSedePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
