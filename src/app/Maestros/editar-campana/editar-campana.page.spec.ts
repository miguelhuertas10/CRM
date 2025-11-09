import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarCampanaPage } from './editar-campana.page';

describe('EditarCampanaPage', () => {
  let component: EditarCampanaPage;
  let fixture: ComponentFixture<EditarCampanaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(EditarCampanaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
