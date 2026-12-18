import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusBadgeComponent } from '../../components/status-badge/status-badge';

@Component({
  imports: [RouterLink, StatusBadgeComponent],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  summaryCards = [
    {
      title: 'Total Requests',
      count: 24,
      icon: 'bi-file-earmark-text'
    },
    {
      title: 'Submitted',
      count: 6,
      icon: 'bi-send'
    },
    {
      title: 'Under Review',
      count: 8,
      icon: 'bi-clock-history'
    },
    {
      title: 'Approved',
      count: 7,
      icon: 'bi-check-circle'
    },
    {
      title: 'Rejected',
      count: 3,
      icon: 'bi-x-circle'
    }
  ];

  recentRequests = [
    {
      id: 'REQ-1021',
      employee: 'Sarah Johnes',
      type: 'Equipment Request',
      date: '19 Dec 2026',
      status: 'Submitted'
    },
    {
      id: 'REQ-1024',
      employee: 'Sarah Johnson',
      type: 'Leave Request',
      date: '10 Dec 2026',
      status: 'Under Review'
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
