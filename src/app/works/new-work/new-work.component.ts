import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { taskInfo } from '../work/work.model';

@Component({
  selector: 'app-new-work',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-work.component.html',
  styleUrl: './new-work.component.css'
})
export class NewWorkComponent {

  @Output() cancel = new EventEmitter<void>();
  @Output() add = new EventEmitter<taskInfo>()
  titleInput = '';
  summaryInput = '';
  dateInput = '';

  cancelTask() {
    this.cancel.emit();
  }

  sendTask() {
    this.add.emit({
      titulo: this.titleInput,
      resumen: this.summaryInput,
      fecha: this.dateInput
    });
  }

}
