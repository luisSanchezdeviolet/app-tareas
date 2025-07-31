import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-works',
  standalone: true,
  templateUrl: './works.component.html',
  styleUrl: './works.component.css'
})
export class WorksComponent {
  @Input() nombre?: string;
}
