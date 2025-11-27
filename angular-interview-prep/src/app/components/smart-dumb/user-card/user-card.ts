import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { IUser } from '../../../services/user';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard {
  @Input() user?: IUser;
  @Output() select = new EventEmitter<IUser>();

  onClick() {
    if (this.user) this.select.emit(this.user);
  }
}
