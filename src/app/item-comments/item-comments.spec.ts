import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemComments } from './item-comments';

describe('ItemComments', () => {
  let component: ItemComments;
  let fixture: ComponentFixture<ItemComments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemComments],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemComments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
