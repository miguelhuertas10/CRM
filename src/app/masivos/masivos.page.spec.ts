import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MasivosPage } from './masivos.page';

describe('MasivosPage', () => {
  let component: MasivosPage;
  let fixture: ComponentFixture<MasivosPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(MasivosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
