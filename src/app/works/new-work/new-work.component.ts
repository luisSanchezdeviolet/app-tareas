import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { taskInfo } from '../work/work.model';
import { TaskService } from '../works.service';

@Component({
  selector: 'app-new-work',
  standalone: true,
  imports: [FormsModule],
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
