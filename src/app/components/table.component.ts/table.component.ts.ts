import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RowData } from '../../models/TableModels';

@Component({
  selector: 'app-table',
  imports: [ReactiveFormsModule],
  templateUrl: './table.component.ts.html',
  styleUrl: './table.component.ts.css',
  standalone: true
})
export class TableComponent {
  tableData: RowData[] = [];

  tableForm = new FormGroup({
    filmNum: new FormControl(0),
    filmTitle: new FormControl(''),
    genre: new FormControl(''),
    releaseOfYear: new FormControl(0),
    filmDirector: new FormControl(''),
  });

  Submit() {
    const value = this.tableForm.value as RowData;

    this.tableData.push({
      ...value,
      filmNum: this.tableData.length + 1
    });

    this.tableForm.reset({
      filmNum: 0,
      releaseOfYear: 0
    });
  }
  Delete(index: number) {
    this.tableData.splice(index, 1);
  }
}
