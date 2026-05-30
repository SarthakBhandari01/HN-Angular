import { TestBed } from '@angular/core/testing';

import { HackernewsApi } from './hackernews-api';

describe('HackernewsApi', () => {
  let service: HackernewsApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HackernewsApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
