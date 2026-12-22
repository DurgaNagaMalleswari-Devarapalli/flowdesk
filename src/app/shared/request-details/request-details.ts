import { Component, Input, Output, EventEmitter } from '@angular/core';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { RequestInterface } from '../../models/request.model';

@Component({
  imports: [StatusBadgeComponent],
  selector: 'app-request-details',
  styleUrl: './request-details.css',
  templateUrl: './request-details.html',
})
export class RequestDetailsComponent {
  @Input() request: RequestInterface | null = null;

  @Output() closePanel = new EventEmitter<void>();

  @Output() startReview = new EventEmitter<void>();

  @Output() approveRequest = new EventEmitter<void>();

  @Output() rejectRequest = new EventEmitter<void>();
  
}
