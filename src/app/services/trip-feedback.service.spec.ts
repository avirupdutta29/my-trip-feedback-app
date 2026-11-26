import { TestBed } from '@angular/core/testing';

import { TripFeedbackService } from './trip-feedback.service';

describe('TripFeedbackService', () => {
  let service: TripFeedbackService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripFeedbackService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
