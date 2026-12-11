import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  summaryCards = [
    {
      title: 'Total Requests',
      count: 128,
      icon: 'bi-file-earmark-text'
    },
    {
      title: 'Pending Requests',
      count: 24,
      icon: 'bi-clock-history'
    },
    {
      title: 'Approved',
      count: 86,
      icon: 'bi-check-circle'
    },
    {
      title: 'Rejected',
      count: 18,
      icon: 'bi-x-circle'
    }
  ];

  recentRequests = [
    {
      id: 'REQ-1024',
      employee: 'Sarah Johnson',
      type: 'Leave Request',
      date: '10 Dec 2026',
      status: 'Pending'
    },
    {
      id: 'REQ-1023',
      employee: 'Michael Brown',
      type: 'Equipment Request',
      date: '09 Dec 2026',
      status: 'Approved'
    },
    {
      id: 'REQ-1022',
      employee: 'Emily Davis',
      type: 'Work From Home',
      date: '08 Dec 2026',
      status: 'Rejected'
    }
  ];
  
}
