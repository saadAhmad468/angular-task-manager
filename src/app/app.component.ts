import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { User } from './user/user';
import { DUMMY_USERS } from './dummy-users';
import { taskcomponent } from './task/task.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, User, taskcomponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUser?:string;

  get selectUser() {
    return this.users.find((user) => user.id === this.selectedUser)!;
  }

  SelectUser(id: string) {
    this.selectedUser = id;
  }
}