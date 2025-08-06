import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-new-work',
  standalone: true,
  imports: [],
  templateUrl: './new-work.component.html',
  styleUrl: './new-work.component.css'
})
export class NewWorkComponent {

  @Output() cancel = new EventEmitter<void>();

  cancelTask() {
    this.cancel.emit();
  }

}
