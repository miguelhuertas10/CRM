import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RenovacionSedePage } from './renovacion-sede.page';

describe('RenovacionSedePage', () => {
  let component: RenovacionSedePage;
  let fixture: ComponentFixture<RenovacionSedePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(RenovacionSedePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
