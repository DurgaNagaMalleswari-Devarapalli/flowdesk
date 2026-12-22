export interface RequestInterface {
  id: number;
  title: string;
  type: string;
  submittedDate: string;
  status: 'Submitted' | 'Under Review' | 'Approved' | 'Rejected';
  description: string;
  employeeName: string;
  department: string;
  rejectionReason?: string;
}