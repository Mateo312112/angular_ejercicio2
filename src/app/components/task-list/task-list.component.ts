import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskInputComponent } from '../task-input/task-input.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskInputComponent],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent {
  tareas: string[] = ['Comprar leche', 'Estudiar Angular', 'Hacer ejercicio'];

  agregarTarea(tarea: string) {
    this.tareas.push(tarea);
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }
}
