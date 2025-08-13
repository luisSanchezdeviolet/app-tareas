import { Injectable } from "@angular/core";
import { taskInfo } from "./work/work.model";


@Injectable({providedIn:'root'})
export class TaskService {
    private tasks = [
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

  constructor() {
    const tasks = localStorage.getItem('tasks');
    if(tasks) {
        this.tasks = JSON.parse(tasks);
    }
  }

  getTasksbyUser(idUser: string) {
    return this.tasks.filter((task) => task.idUsuario === idUser);
  }

  addTask(taskInfo: taskInfo, idUser: string) {
    this.tasks.unshift({
      id: new Date().getTime.toString(),
      titulo: taskInfo.titulo,
      resumen: taskInfo.resumen,
      expira: taskInfo.fecha,
      idUsuario: idUser
    });

    this.saveTasks();
  }


  deleteTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id)
    this.saveTasks();
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks))
  }

}