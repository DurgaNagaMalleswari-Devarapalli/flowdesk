import { Component } from '@angular/core';
import { RequestInterface } from '../../models/request.model';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { RequestService } from '../../services/request-service';
@Component({
  imports: [StatusBadgeComponent],
  selector: 'app-approvals',
  styleUrl: './approvals.css',
  templateUrl: './approvals.html',
})
export class ApprovalsComponent {

  approvalRequests: RequestInterface[] = [];

  constructor(private requestService: RequestService) {
    this.approvalRequests = this.requestService.getRequests();
  }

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
}
