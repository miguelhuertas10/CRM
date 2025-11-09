import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecordatoriosSegPage } from './recordatorios-seg.page';

describe('RecordatoriosSegPage', () => {
  let component: RecordatoriosSegPage;
  let fixture: ComponentFixture<RecordatoriosSegPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(RecordatoriosSegPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
