import { Component, Input } from '@angular/core';
import { WorkComponent } from './work/work.component';
import { NewWorkComponent } from './new-work/new-work.component';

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

  works = [
    {
      id: 't1',
      idUsuario: 'u1',
      titulo: 'Dominar Angular',
      resumen: 'Apreder todas las características básicas y avanzasAngular cómo apicarlas.',
      expira: '2025-01-01'
    },
    {
      id: 't2',
      idUsuario: 'u3',
      titulo: 'Crear el primer prototipo',
      resumen: 'Crear el primer prototipo del sitio web de la tienda',
      expira: '2025-11-05',
    },
    {
      id: 't3',
      idUsuario: 'u3',
      titulo: 'Preparar la plantilla del carrito',
      resumen: 'Preparar y describir una plantilla de carrito de compras de la tienda online',
      expira: '2025-05-16',
    },
  ]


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

}
