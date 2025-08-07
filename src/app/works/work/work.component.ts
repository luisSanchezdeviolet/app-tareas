import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Work } from './work.model';
import { CardComponent } from '../../shared/card/card.component';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CardComponent, DatePipe],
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
