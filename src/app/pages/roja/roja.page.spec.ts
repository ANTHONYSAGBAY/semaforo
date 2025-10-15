import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RojaPage } from './roja.page';

describe('RojaPage', () => {
  let component: RojaPage;
  let fixture: ComponentFixture<RojaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RojaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
