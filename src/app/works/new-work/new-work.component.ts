import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TaskService } from '../works.service';

@Component({
  selector: 'app-new-work',
  standalone: false,
  templateUrl: './new-work.component.html',
  styleUrl: './new-work.component.css'
})
export class NewWorkComponent {

  @Input({required: true}) idUser!: string;

  @Output() close = new EventEmitter<void>();
  titleInput = '';
  summaryInput = '';
  dateInput = '';
  private taskService = inject(TaskService)

  cancelTask() {
    this.close.emit();
  }

  sendTask() {
    this.taskService.addTask({
      titulo: this.titleInput,
      resumen: this.summaryInput,
      fecha: this.dateInput
    }, this.idUser)
    this.close.emit();
  }

}
