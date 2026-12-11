import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { MyRequestsComponent } from './pages/my-requests/my-requests';
import { ApprovalsComponent } from './pages/approvals/approvals';
import { UsersComponent } from './pages/users/users';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'my-requests', component: MyRequestsComponent },
    { path: 'approvals', component: ApprovalsComponent },
    { path: 'users', component: UsersComponent },
    { path: '**', redirectTo: 'dashboard' }
];
