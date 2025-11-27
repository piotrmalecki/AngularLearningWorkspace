import { Component } from '@angular/core';
import { User, IUser } from '../../../services/user';
import { UserCard } from '../user-card/user-card';

@Component({
  selector: 'app-user-list-container',
  imports: [UserCard],
  templateUrl: './user-list-container.html',
  styleUrl: './user-list-container.css',
})
export class UserListContainer {
  users: IUser[] = [];
  selected?: IUser;

  constructor(private userSvc: User) {
    this.users = this.userSvc.getUsers();
  }

  onSelect(user: IUser) {
    this.selected = user;
  }
}
