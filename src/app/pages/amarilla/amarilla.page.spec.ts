import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AmarillaPage } from './amarilla.page';

describe('AmarillaPage', () => {
  let component: AmarillaPage;
  let fixture: ComponentFixture<AmarillaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AmarillaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
