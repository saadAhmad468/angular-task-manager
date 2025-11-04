import { Component, Input,  Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';

type Task = {
      id: string,
      Userid :string,
      title: string,
      summary:string,
      dueDate: Date,
}



@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './new-task.html',
  styleUrl: './new-task.css'
})

export class NewTask {

enteredtitle = '';
enteredsummary = '';
enteredDate!:'';


@Input() task!: Task;
@Output() cancel = new EventEmitter<void>();

@Output() add = new EventEmitter<{title:string; summary:string; dueDate:string}>();

Oncancel(){
    this.cancel.emit(); 
}


Onsubmit(){
  this.add.emit({
    title: this.enteredtitle,
    summary: this.enteredsummary,
    dueDate: this.enteredDate
  });
}

}
