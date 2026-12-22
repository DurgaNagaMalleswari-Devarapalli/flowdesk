import { Component, Input, Output, EventEmitter } from '@angular/core';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { RequestInterface } from '../../models/request.model';
import { ConfirmationDialog } from '../confirmation-dialog/confirmation-dialog';

@Component({
  imports: [StatusBadgeComponent, ConfirmationDialog],
  selector: 'app-request-details',
  styleUrl: './request-details.css',
  templateUrl: './request-details.html',
})
export class RequestDetailsComponent {
  @Input() request: RequestInterface | null = null;

  @Output() closePanel = new EventEmitter<void>();

  @Output() startReview = new EventEmitter<void>();

  @Output() approveRequest = new EventEmitter<void>();

  @Output() rejectRequest = new EventEmitter<string>();
  
  @Input() showConfirmation: boolean = false;

  @Input() confirmationType: 'approve' | 'reject' | null = null;

  openConfirmation(type: 'approve' | 'reject') {
    this.confirmationType = type;
    this.showConfirmation = true;
  }

  onConfirm(reason: string) {
    if(this.confirmationType === 'approve') {
      this.approveRequest.emit();
    } else if (this.confirmationType === 'reject') {
      this.rejectRequest.emit(reason);
    }

    this.showConfirmation = false;

  }

  onCancel() {
    this.showConfirmation = false;
    this.confirmationType = null;
  }

}
