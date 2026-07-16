import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RestaurantModalComponent } from './restaurant-modal.component';

describe('RestaurantModalComponent', () => {
  let component: RestaurantModalComponent;
  let fixture: ComponentFixture<RestaurantModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [RestaurantModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RestaurantModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
