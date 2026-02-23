import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {

  users: User[] = [];
  filteredUsers: User[] = [];

  loading = false;
  searchTerm = '';

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {

    this.loading = true;

    this.userService.getUsers().subscribe({

      next: (data) => {

        this.users = data;
        this.filteredUsers = data;

        this.loading = false;

        this.cdr.detectChanges(); // ⭐ FIX

      },

      error: (err) => {

        console.error(err);

        this.loading = false;

        this.cdr.detectChanges(); // ⭐ FIX

      }

    });

  }

  search() {

    const term = this.searchTerm.toLowerCase();

    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(term)
    );

  }

}