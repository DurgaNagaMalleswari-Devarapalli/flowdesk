import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { RequestInterface } from '../../models/request.model';
import { RequestService } from '../../services/request-service';
import { CreateRequestComponent } from '../../shared/create-request/create-request';
@Component({
  imports: [RouterLink, StatusBadgeComponent, CreateRequestComponent],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  allRequests: RequestInterface[] = [];
  recentRequests: RequestInterface[] = [];
  isRequestFromOpen: boolean = false;

  constructor(private requestService: RequestService) {
    this.loadRecentrequests();
  }

  get summaryCards() {
    return [
      {
        title: 'Total Requests',
        count: this.allRequests.length,
        icon: 'bi-file-earmark-text'
      },
      {
        title: 'Submitted',
        count: this.allRequests.filter(
          requestItem => requestItem.status === 'Submitted'
        ).length,
        icon: 'bi-send'
      },
      {
        title: 'Under Review',
        count: this.allRequests.filter(
          requestItem => requestItem.status === 'Under Review'
        ).length,
        icon: 'bi-clock-history'
      },
      {
        title: 'Approved',
        count: this.allRequests.filter(
          requestItem => requestItem.status === 'Approved'
        ).length,
        icon: 'bi-check-circle'
      },
      {
        title: 'Rejected',
        count: this.allRequests.filter(
          requestItem => requestItem.status === 'Rejected'
        ).length,
        icon: 'bi-x-circle'
      }
    ];
  }

  openRequestForm () {
    this.isRequestFromOpen = true;
  }

  closeRequestFrom() {
    this.isRequestFromOpen = false;
  }

  onSubmitRequest(requestData: {title:string,type:string,description:string}) {
    this.requestService.addRequest(requestData);
    this.loadRecentrequests();
    this.closeRequestFrom();
  }

  loadRecentrequests() {
    this.allRequests = this.requestService.getRequests();

    this.recentRequests = [...this.allRequests].sort(
        (a,b)=> 
        new Date(b.submittedDate).getTime() - 
        new Date(a.submittedDate).getTime()
      ).slice(0,5);
  }

}
