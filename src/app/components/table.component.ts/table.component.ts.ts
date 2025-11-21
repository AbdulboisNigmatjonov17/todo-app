import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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

  tableModels: RowData = {
    filmNum: 0,
    filmTitle: '',
    genre: '',
    releaseOfYear: 0,
    filmDirector: '',
  };

  tableForm = new FormGroup({
    filmNum: new FormControl(this.tableModels.filmNum),
    filmTitle: new FormControl(this.tableModels.filmTitle, Validators.required),
    genre: new FormControl(this.tableModels.genre, Validators.required),
    releaseOfYear: new FormControl(this.tableModels.releaseOfYear, [Validators.required, Validators.min(1900)]),
    filmDirector: new FormControl(this.tableModels.filmDirector, Validators.required),
  });

  Submit() {
    const value = this.tableForm.value as RowData;

    this.tableData.push({
      ...value,
      filmNum: this.tableData.length + 1
    });

    this.tableForm.reset({
      filmNum: 0,
    });
  }
  Delete(index: number) {
    this.tableData.splice(index, 1);
  }
  Edit(index: number) {
    this.tableForm.setValue({
      filmNum: this.tableData[index].filmNum,
      filmTitle: this.tableData[index].filmTitle,
      genre: this.tableData[index].genre,
      releaseOfYear: this.tableData[index].releaseOfYear,
      filmDirector: this.tableData[index].filmDirector,
    })
    this.Delete(index);
  }
}
