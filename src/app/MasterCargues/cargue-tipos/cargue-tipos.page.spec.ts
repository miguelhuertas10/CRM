import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CargueTiposPage } from './cargue-tipos.page';

describe('CargueTiposPage', () => {
  let component: CargueTiposPage;
  let fixture: ComponentFixture<CargueTiposPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CargueTiposPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
