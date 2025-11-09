import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectCampanaPage } from './select-campana.page';

describe('SelectCampanaPage', () => {
  let component: SelectCampanaPage;
  let fixture: ComponentFixture<SelectCampanaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SelectCampanaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
