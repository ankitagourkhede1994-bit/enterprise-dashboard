import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Api } from './api';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private api: Api) {}

  getUsers(): Observable<User[]> {
    return this.api.getUsers();
  }

}