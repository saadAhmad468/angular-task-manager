import { Injectable } from "@angular/core";
 @Injectable({ providedIn: 'root'})
export class TaskService {
  // Service methods and properties

  private Tasks = [
      {
      id: 't1',
      Userid : 'u1',
      title: 'Complete Angular Assignment',
      summary: 'Finish the Angular component implementation by end of the week.',
      dueDate: new Date('2024-07-01'),
      priority: 'High',
    },
          {
      id: 't2',
      Userid : 'u1',
      title: 'Complete Angular Assignment',
      summary: 'Finish the Angular component implementation by end of the week.',
      dueDate: new Date('2024-07-01'),
    },
          {
      id: 't3',
      Userid : 'u2',
      title: 'Complete Angular Assignment',
      summary: 'Finish the Angular component implementation by end of the week.',
      dueDate: new Date('2024-07-01'),
    },
  ]

  selectedUserTasks(id: string) {
    return this.Tasks.filter(task => task.Userid === id);
  }

  constructor(){
    const tasks = localStorage.getItem('tasks')
  
  if (tasks) {
    this.Tasks= JSON.parse(tasks)
  }
}

AddTask(data:{title:string; summary:string; dueDate:string}, Userid:string){
  const newTask = {
    id: 't' + (this.Tasks.length + 1),
    Userid,
    title: data.title,
    summary: data.summary,
    dueDate: new Date(data.dueDate),
  };
  this.Tasks.push(newTask);
  this.savetask();
}


  RemoveTask(id: string) {
    this.Tasks =this.Tasks.filter(task => task.id !== id);
    this.savetask();
  }

  private savetask(){
    localStorage.setItem('tasks', JSON.stringify(this.Tasks))
  }
}