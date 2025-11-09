import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CampanasPage } from './campanas.page';

describe('CampanasPage', () => {
  let component: CampanasPage;
  let fixture: ComponentFixture<CampanasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CampanasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
