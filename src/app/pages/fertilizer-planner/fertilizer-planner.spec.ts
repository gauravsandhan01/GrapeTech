import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FertilizerPlanner } from './fertilizer-planner';

describe('FertilizerPlanner', () => {
  let component: FertilizerPlanner;
  let fixture: ComponentFixture<FertilizerPlanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FertilizerPlanner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FertilizerPlanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
