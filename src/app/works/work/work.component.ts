import { Component, inject, Input } from '@angular/core';
import { Work } from './work.model';
import { CardComponent } from '../../shared/card/card.component';
import { DatePipe } from '@angular/common';
import { TaskService } from '../works.service';


@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CardComponent, DatePipe],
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
