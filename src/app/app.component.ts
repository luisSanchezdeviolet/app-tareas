import { Component } from '@angular/core';
import { FAKE_USERS } from './fake-users';

@Component({
  selector: 'app-raiz',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = FAKE_USERS;
  idUserSelect?: string;

  get userSelected() {
    return this.users.find((user) => user.id === this.idUserSelect)!;
  }

  selectedUsers(id: string) {
    this.idUserSelect = id;
  }
}
