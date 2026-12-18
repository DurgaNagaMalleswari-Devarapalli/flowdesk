import { Component, signal } from '@angular/core';
import { RequestInterface } from '../../models/request.model';
import { FormsModule } from '@angular/forms';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';

@Component({
  imports: [FormsModule, StatusBadgeComponent],
  selector: 'app-my-requests',
  styleUrl: './my-requests.css',
  templateUrl: './my-requests.html',
})
export class MyRequestsComponent {

  searchText = signal('');
  selectedStatus = signal('All');

  requests: RequestInterface[] = [
    {
      id: 1,
      title: 'Work from home request',
      type: 'Remote Work',
      submittedDate: '2026-12-08',
      status: 'Submitted',
      description: 'Requesting permission to work from home for two days.'
    },
    {
      id: 2,
      title: 'Annual leave request',
      type: 'Leave',
      submittedDate: '2026-12-05',
      status: 'Approved',
      description: 'Requesting annual leave for personal reasons.'
    },
    {
      id: 3,
      title: 'Laptop replacement',
      type: 'IT Support',
      submittedDate: '2026-12-03',
      status: 'Under Review',
      description: 'Requesting a replacement laptop due to hardware issues.'
    },
    {
      id: 4,
      title: 'Expense reimbursement',
      type: 'Finance',
      submittedDate: '2026-12-01',
      status: 'Rejected',
      description: 'Requesting reimbursement for travel expenses incurred during a business trip.'
    }
  ];

  searchRequests() {
    const search = this.searchText().trim().toLowerCase();
    const status = this.selectedStatus();

    return this.requests.filter(requestItem => {

      const matchesSearch =
          requestItem.title.toLowerCase().includes(search) ||
          requestItem.type.toLowerCase().includes(search)
    
      const matchesStatus =
          status === 'All' || requestItem.status === status;

      return matchesSearch && matchesStatus;
    
    });
  }

  onStatusChange(status: string) {
    this.selectedStatus.set(status);
    this.searchText.set('');
  }

  onSearchChange(value: string) {
    this.searchText.set(value);
    this.selectedStatus.set('All');
  }
}
