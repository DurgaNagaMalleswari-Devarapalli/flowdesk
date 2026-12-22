import { Component } from '@angular/core';
import { RequestInterface } from '../../models/request.model';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { RequestService } from '../../services/request-service';
import { RequestDetailsComponent } from '../../shared/request-details/request-details';
@Component({
  imports: [StatusBadgeComponent, RequestDetailsComponent],
  selector: 'app-approvals',
  styleUrl: './approvals.css',
  templateUrl: './approvals.html',
})
export class ApprovalsComponent {

  approvalRequests: RequestInterface[] = [];

  selectedRequest: RequestInterface | null = null;

  constructor(private requestService: RequestService) {
    this.approvalRequests = this.requestService.getRequests();
  }

  // This getter computes summary statistics for the approval requests, categorizing them by their status and providing counts for each category. It returns an array of objects, each containing a label, count, and icon representing the status of the requests.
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

  openRequestPanel(requestItem: RequestInterface) {
    this.selectedRequest = requestItem;
  }

  closeRequestPanel() {
    this.selectedRequest = null;
  }

  onStartReview() {

    if (!this.selectedRequest) return;

    this.selectedRequest.status = 'Under Review';

  }

  onApproveRequest() {

    if (!this.selectedRequest) return;

    this.selectedRequest.status = 'Approved';

  }

  onRejectRequest(reason: string) {
      
    if (this.selectedRequest) {
      this.selectedRequest.status = 'Rejected';
      this.selectedRequest.rejectionReason = reason;
    }

  }  

}
