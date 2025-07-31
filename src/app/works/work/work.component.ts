import { Component, Input } from '@angular/core';


interface Work {
    id: string,
    idUsuario: string,
    titulo: string,
    resumen: string,
    expira: string,
}


@Component({
  selector: 'app-work',
  standalone: true,
  imports: [],
  templateUrl: './work.component.html',
  styleUrl: './work.component.css'
})
export class WorkComponent {

  @Input() work!: Work;

}
