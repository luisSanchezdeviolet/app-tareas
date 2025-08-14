import { Component, inject, Input } from '@angular/core';
import { Work } from './work.model';
import { TaskService } from '../works.service';


@Component({
  selector: 'app-work',
  standalone: false,
  templateUrl: './work.component.html',
  styleUrl: './work.component.css'
})
export class WorkComponent {

  @Input({required: true}) work!: Work;
  private taskService = inject(TaskService);

  completingTask() {
    this.taskService.deleteTask(this.work.id)
  }


}
