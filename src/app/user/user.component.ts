import { Component, Input, input, computed, Output, EventEmitter, output } from '@angular/core';

interface User {
    id: string,
    avatar: string,
    name: string;
  }

// type User = {
//     id: string,
//     avatar: string,
//     name: string;
//   }



@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  @Input({required: true}) user!: User;
  @Output() selected = new EventEmitter<string>();
  // selected = output<string>();
  // avatar = input.required<string>();
  // nombre = input.required<string>();

  get routeImage() {
    return 'assets/usuarios/'+this.user.avatar;
  }


  // routeImage = computed(() => 'assets/usuarios/'+this.avatar());
  
  userSelected() {
    this.selected.emit(this.user.id);
  }

}
