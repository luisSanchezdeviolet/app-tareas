import { Component, Input, input, computed, Output, EventEmitter, output } from '@angular/core';
import { User } from './user.model';
import { CardComponent } from '../shared/card/card.component';


// type User = {
//     id: string,
//     avatar: string,
//     name: string;
//   }



@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  @Input({required: true}) user!: User;
  @Input({required: true}) selectection!: boolean;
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
