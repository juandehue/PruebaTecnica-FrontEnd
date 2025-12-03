import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { User, UserCreate } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  users: User[] = [];
  showForm = false;

  newUser: UserCreate = {
    name: '',
    lastname: '',
    email: '',
    password: '',
    roleId: 0 
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe(res => {
      console.log( res)
      this.users = res;
    });
  }

  createUser() {
    this.userService.create(this.newUser).subscribe(() => {
      this.loadUsers();
      this.showForm = false;

      this.newUser = {
        name: '',
        lastname: '',
        email: '',
        password: '',
        roleId: 0
      };

    });
  }


}
