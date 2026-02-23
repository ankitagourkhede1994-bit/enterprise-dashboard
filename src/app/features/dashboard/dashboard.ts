import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user';

import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  users: User[] = [];
  loading = false;

  chart: any;

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadDashboardData();

  }

  loadDashboardData() {

    this.loading = true;

    this.userService.getUsers().subscribe({

      next: (data) => {

        this.users = data.slice(0, 10);

        this.loading = false;

        this.cdr.detectChanges();

        this.createChart();

      },

      error: () => {

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

  createChart() {

    const labels = this.users.map(user => user.name);

    const data = this.users.map(user => user.id);

    this.chart = new Chart('userChart', {

      type: 'bar',

      data: {

        labels: labels,

        datasets: [

          {

            label: 'User IDs',

            data: data

          }

        ]

      },

      options: {

        responsive: true,

        plugins: {

          legend: {
            display: true
          },

          title: {
            display: true,
            text: 'User Distribution'
          }

        }

      }

    });

  }

}