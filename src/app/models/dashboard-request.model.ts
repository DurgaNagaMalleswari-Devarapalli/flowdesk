export interface DashboardRequestInterface {
  id: number;
  employee: string;
  type: string;
  date: string;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
}