import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';

let randomindex =Math.floor(Math.random()*DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
  standalone:true,
})
export class User {
  @Input({required:true}) user!:{
    id: string;
    avatar:string;
    name:string;
  };
  @Output() select = new EventEmitter();

  get filePath() {
    return 'assets/users/' + this.user.avatar;
  }

  SelectUser(){
    this.select.emit(this.user.id)
  }
  
}