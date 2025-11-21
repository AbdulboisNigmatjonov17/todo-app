import { Component, signal } from '@angular/core';
import { TableComponent } from './components/table.component.ts/table.component.ts';

@Component({
  selector: 'app-root',
  imports: [TableComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-app');
}
