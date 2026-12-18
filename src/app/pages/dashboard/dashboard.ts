import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { DashboardRequestInterface } from '../../models/dashboard-request.model';
@Component({
  imports: [RouterLink, StatusBadgeComponent],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  get summaryCards(){
    return [
      {
        title: 'Total Requests',
        count: this.recentRequests.length,
        icon: 'bi-file-earmark-text'
      },
      {
        title: 'Submitted',
        count: this.recentRequests.filter(
          requestItem => requestItem.status === 'Submitted'
        ).length,
        icon: 'bi-send'
      },
      {
        title: 'Under Review',
        count: this.recentRequests.filter(
          requestItem => requestItem.status === 'Under Review'
        ).length,
        icon: 'bi-clock-history'
      },
      {
        title: 'Approved',
        count: this.recentRequests.filter(
          requestItem => requestItem.status === 'Approved'
        ).length,
        icon: 'bi-check-circle'
      },
      {
        title: 'Rejected',
        count: this.recentRequests.filter(
          requestItem => requestItem.status === 'Rejected'
        ).length,
        icon: 'bi-x-circle'
      }
    ];
  }

  recentRequests: DashboardRequestInterface[] = [
    {
      id: 1021,
      employee: 'Sarah Johnes',
      type: 'Equipment Request',
      date: '19 Dec 2026',
      status: 'Submitted'
    },
    {
      id: 1024,
      employee: 'Sarah Johnson',
      type: 'Leave Request',
      date: '10 Dec 2026',
      status: 'Under Review'
    },
    {
      id: 1023,
      employee: 'Michael Brown',
      type: 'Equipment Request',
      date: '09 Dec 2026',
      status: 'Approved'
    },
    {
      id: 1022,
      employee: 'Emily Davis',
      type: 'Work From Home',
      date: '08 Dec 2026',
      status: 'Rejected'
    }
  ];
  
}
