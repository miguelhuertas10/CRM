import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarPerfilesPage } from './editar-perfiles.page';

describe('EditarPerfilesPage', () => {
  let component: EditarPerfilesPage;
  let fixture: ComponentFixture<EditarPerfilesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(EditarPerfilesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
