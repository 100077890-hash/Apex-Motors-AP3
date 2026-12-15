import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapaRastreoPage } from './mapa-rastreo.page';

describe('MapaRastreoPage', () => {
  let component: MapaRastreoPage;
  let fixture: ComponentFixture<MapaRastreoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MapaRastreoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
