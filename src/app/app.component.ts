import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { UserComponent } from './user/user.component';
import { FAKE_USERS } from './fake-users';
import { WorksComponent } from './works/works.component';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-raiz',
  standalone: true,
  imports: [HeaderComponent, UserComponent, WorksComponent, NgFor, NgIf],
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
