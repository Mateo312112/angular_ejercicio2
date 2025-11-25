import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-input.html',
  styleUrls: ['./task-input.css']
})
export class TaskInputComponent {

  nuevaTarea: string = '';

  @Output() tareaEmitida = new EventEmitter<string>();

  enviarTarea() {
    this.tareaEmitida.emit(this.nuevaTarea);
    this.nuevaTarea = '';
  }
}
