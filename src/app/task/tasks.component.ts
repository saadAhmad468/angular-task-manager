import { Component,Input, Output, EventEmitter } from '@angular/core';
import { taskcomponent } from './task.component';
import { DatePipe } from '@angular/common';
type Task = {
      id: string,
      Userid :string,
      title: string,
      summary:string,
      dueDate: Date,
}

@Component({
  selector: 'app-task',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [DatePipe],
})

export class Apptask {
  @Input({required:true}) task!: Task;
  @Output() compelete = new EventEmitter<string>();

  OncompeleteTask(){
    this.compelete.emit(this.task.id);
  }
}