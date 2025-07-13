import { Component } from '@angular/core';
import { FAKE_USERS } from '../fake-users';
const indiceAleatorio = Math.floor(Math.random() * FAKE_USERS.length);

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  usuarioSeleccionado = FAKE_USERS[indiceAleatorio];

  get routeImage(){
    return 'assets/usuarios/'+this.usuarioSeleccionado.avatar;
  }


  userSelected() {
    const indiceAleatorio = Math.floor(Math.random() * FAKE_USERS.length);
    this.usuarioSeleccionado = FAKE_USERS[indiceAleatorio];
  }

}
