import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultasQuejasPage } from './consultas-quejas.page';

describe('ConsultasQuejasPage', () => {
  let component: ConsultasQuejasPage;
  let fixture: ComponentFixture<ConsultasQuejasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(ConsultasQuejasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
