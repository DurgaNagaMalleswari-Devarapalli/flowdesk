import { Component, signal } from '@angular/core';
import { RequestInterface } from '../../models/request.model';
import { FormsModule } from '@angular/forms';
import { StatusBadgeComponent } from '../../shared/status-badge/status-badge';
import { RequestService } from '../../services/request-service';
@Component({
  imports: [FormsModule, StatusBadgeComponent],
  selector: 'app-my-requests',
  styleUrl: './my-requests.css',
  templateUrl: './my-requests.html',
})
export class MyRequestsComponent {

  constructor(private requestService: RequestService) {
    this.loadRequests();
  }

  searchText = signal('');
  selectedStatus = signal('All');

  requests: RequestInterface[] = [];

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

  loadRequests(){
    this.requests = this.requestService.getRequestsByEmployee('Rahul Sharma');
  }

}
