import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CargueCampanaPage } from './cargue-campana.page';

describe('CargueCampanaPage', () => {
  let component: CargueCampanaPage;
  let fixture: ComponentFixture<CargueCampanaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CargueCampanaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
