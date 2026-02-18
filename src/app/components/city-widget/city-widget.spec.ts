import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CityWidget } from './city-widget';

describe('CityWidget', () => {
  let component: CityWidget;
  let fixture: ComponentFixture<CityWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CityWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CityWidget);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
