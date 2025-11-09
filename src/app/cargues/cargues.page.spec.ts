import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarguesPage } from './cargues.page';

describe('CarguesPage', () => {
  let component: CarguesPage;
  let fixture: ComponentFixture<CarguesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CarguesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
