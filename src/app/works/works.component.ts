import { Component, Input } from '@angular/core';
import { WorkComponent } from './work/work.component';
import { NewWorkComponent } from './new-work/new-work.component';
import { taskInfo } from './work/work.model';

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [WorkComponent, NewWorkComponent],
  templateUrl: './works.component.html',
  styleUrl: './works.component.css'
})
export class WorksComponent {
  @Input({required: true}) idUsuario!: string;
  @Input({required: true}) nombre!: string;
  addingWork: boolean = false;

  


  get workUserSelected() {
    return this.works.filter((work) => work.idUsuario === this.idUsuario);
  }

  completingTask(id: string) {
    this.works = this.works.filter((work) => work.id !== id)
  }

  createTask() {
    this.addingWork = true;

  }


  cancelTask() {
    this.addingWork = false;
  }

  addTask(taskInfo: taskInfo) {
    

    this.addingWork = false;
  }

}
