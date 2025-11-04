import { Component, input, Input } from '@angular/core';
import { Apptask } from './tasks.component';
import { User } from '../user/user';
import { NewTask } from './new-task/new-task';
import {TaskService} from './task.service';

@Component({
  selector: 'user-task',
  standalone: true,
  templateUrl: './task.component.html', 
  imports: [Apptask,  NewTask],
  styleUrl: './task.component.css'
})

export class taskcomponent {
    @Input() name?: string;
    @Input() id?: string; 
  showform = false;

constructor(private taskService: TaskService) {}

  get selectedUserTasks() {
    return this.taskService.selectedUserTasks(this.id!);
  }

  OncompeleteTask(id: string) {
    this.taskService.RemoveTask(id);
  } 

  formopen(){
    this.showform = true;
  }

  formclose(){
    this.showform = false;
  }

savedata(data:{title:string; summary:string; dueDate:string}){
  this.taskService.AddTask(data, this.id!);
  this.showform = false;
}

}