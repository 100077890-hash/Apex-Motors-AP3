import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NfcVehiculoPage } from './nfc-vehiculo.page';

describe('NfcVehiculoPage', () => {
  let component: NfcVehiculoPage;
  let fixture: ComponentFixture<NfcVehiculoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NfcVehiculoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
