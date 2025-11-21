import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableComponentTs } from './table.component.ts';

describe('TableComponentTs', () => {
  let component: TableComponentTs;
  let fixture: ComponentFixture<TableComponentTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponentTs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableComponentTs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
