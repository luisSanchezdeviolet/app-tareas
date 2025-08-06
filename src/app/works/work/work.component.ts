import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Work } from './work.model';


@Component({
  selector: 'app-work',
  standalone: true,
  imports: [],
  templateUrl: './work.component.html',
  styleUrl: './work.component.css'
})
export class WorkComponent {

  @Input({required: true}) work!: Work;
  @Output() finished = new EventEmitter<string>();

  completingTask() {
    this.finished.emit(this.work.id);
  }


}
