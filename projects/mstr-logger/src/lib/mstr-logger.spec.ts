import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MstrLogger } from './mstr-logger';

describe('MstrLogger', () => {
  let component: MstrLogger;
  let fixture: ComponentFixture<MstrLogger>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MstrLogger]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MstrLogger);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
