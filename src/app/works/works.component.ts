import { Component, Input } from '@angular/core';
import { TaskService } from './works.service';

@Component({
  selector: 'app-works',
  standalone: false,
  templateUrl: './works.component.html',
  styleUrl: './works.component.css'
})
export class WorksComponent {
  @Input({required: true}) idUsuario!: string;
  @Input({required: true}) nombre!: string;
  addingWork: boolean = false;

  constructor(private taskService: TaskService){
  }
  


  get workUserSelected() {
    return this.taskService.getTasksbyUser(this.idUsuario);
  }

  

  createTask() {
    this.addingWork = true;

  }


  cancelTask() {
    this.addingWork = false;
  }

  

  

}
