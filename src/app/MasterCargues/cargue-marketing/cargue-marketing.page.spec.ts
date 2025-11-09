import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CargueMarketingPage } from './cargue-marketing.page';

describe('CargueMarketingPage', () => {
  let component: CargueMarketingPage;
  let fixture: ComponentFixture<CargueMarketingPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CargueMarketingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
