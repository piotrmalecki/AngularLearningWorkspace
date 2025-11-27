import { Injectable } from '@angular/core';

export interface IUser {
  id: number;
  name: string;
  email?: string;
}

@Injectable({
  providedIn: 'root',
})
export class User {
  // simple in-memory user list for demo
  private users: IUser[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'Carol', email: 'carol@example.com' },
  ];

  getUsers(): IUser[] {
    // return shallow copy to simulate immutability expectations
    return this.users.map(u => ({ ...u }));
  }
}
