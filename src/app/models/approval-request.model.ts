import { RequestInterface } from './request.model';

export interface ApprovalRequestInterface extends RequestInterface {
  employeeName: string;
  department: string;
}
