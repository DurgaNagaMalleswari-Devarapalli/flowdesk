import { Component } from '@angular/core';
import { ApprovalRequestInterface } from '../../models/approval-request.model';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';

@Component({
  imports: [StatusBadgeComponent],
  selector: 'app-approvals',
  styleUrl: './approvals.css',
  templateUrl: './approvals.html',
})
export class ApprovalsComponent {

  get summaryCards() {
    return [
      {
        label: 'Total Requests',
        count: this.approvalRequests.length,
        icon: 'bi-file-earmark-text'
      },
      {
        label: 'Submitted',
        count: this.approvalRequests.filter(
          requestItem => requestItem.status === 'Submitted'
        ).length,
        icon: 'bi-send'
      },
      {
        label: 'Under Review',
        count: this.approvalRequests.filter(
          requestItem => requestItem.status === 'Under Review'
        ).length,
        icon: 'bi-clock-history'
      },
      {
        label: 'Approved',
        count: this.approvalRequests.filter(
          requestItem => requestItem.status === 'Approved'
        ).length,
        icon: 'bi-check-circle'
      },
      {
        label: 'Rejected',
        count: this.approvalRequests.filter(
          requestItem => requestItem.status === 'Rejected'
        ).length,
        icon: 'bi-x-circle'
      }
    ];
  }

  
  approvalRequests: ApprovalRequestInterface[] = [
   
    {
      id: 101,
      title: 'Work From Home Request',
      type: 'Remote Work',
      submittedDate: '2026-11-15',
      status: 'Submitted',
      employeeName: 'Rahul Sharma',
      department: 'Engineering',
      description: 'Requesting permission to work from home for three days.'
    },
    {
      id: 102,
      title: 'Annual Leave Request',
      type: 'Leave',
      submittedDate: '2026-11-16',
      status: 'Submitted',
      employeeName: 'Priya Nair',
      department: 'Marketing',
      description: 'Requesting annual leave for personal reasons.'
    },
    {
      id: 103,
      title: 'Software License Request',
      type: 'IT Support',
      submittedDate: '2026-11-12',
      status: 'Under Review',
      employeeName: 'Arjun Rao',
      department: 'Design',
      description: 'Requesting a design software license for project work.'
    },
    {
      id: 104,
      title: 'Conference Attendance',
      type: 'Training',
      submittedDate: '2026-11-13',
      status: 'Under Review',
      employeeName: 'Sneha Patel',
      department: 'Engineering',
      description: 'Requesting approval to attend a technical conference.'
    },
    {
      id: 105,
      title: 'Medical Leave Request',
      type: 'Leave',
      submittedDate: '2026-11-10',
      status: 'Approved',
      employeeName: 'Kiran Kumar',
      department: 'Finance',
      description: 'Requesting leave for a personal appointment.'
    },
    {
      id: 106,
      title: 'Equipment Request',
      type: 'Hardware',
      submittedDate: '2026-11-09',
      status: 'Approved',
      employeeName: 'Ananya Das',
      department: 'HR',
      description: 'Requesting a second monitor for daily work.'
    },
    {
      id: 107,
      title: 'Work From Home Request',
      type: 'Remote Work',
      submittedDate: '2026-11-08',
      status: 'Rejected',
      employeeName: 'Vikram Singh',
      department: 'Operations',
      description: 'Requesting remote work for the full week.'
    },
    {
      id: 108,
      title: 'Training Budget Request',
      type: 'Training',
      submittedDate: '2026-11-07',
      status: 'Rejected',
      employeeName: 'Meera Joshi',
      department: 'Finance',
      description: 'Requesting a budget for an external training course.'
    }

  ];
  

}
