import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarRecursosPage } from './editar-recursos.page';

describe('EditarRecursosPage', () => {
  let component: EditarRecursosPage;
  let fixture: ComponentFixture<EditarRecursosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(EditarRecursosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
