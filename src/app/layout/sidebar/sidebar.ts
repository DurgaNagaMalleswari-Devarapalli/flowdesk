import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  @Input() isOpen = false;

  @Output() closeSidebar = new EventEmitter<void>();

  menuItems = [
    {
      label: 'Dashboard',
      icon: 'bi bi-grid',
      route: '/dashboard'
    },
    {
      label: 'My Requests',
      icon: 'bi bi-file-earmark-text',
      route: '/my-requests'
    },
    {
      label: 'Approvals',
      icon: 'bi bi-check2-square',
      route: '/approvals'
    },
    {
      label: 'Users & Roles',
      icon: 'bi bi-people',
      route: '/users'
    }
  ];
}
