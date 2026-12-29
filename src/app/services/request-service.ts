import { Injectable } from '@angular/core';
import { RequestInterface } from '../models/request.model';

@Injectable({
  providedIn: 'root'
})
export class RequestService {
  requests: RequestInterface[] = [
    {
      id: 101,
      employeeName: 'Rahul Sharma',
      department: 'IT',
      title: 'Laptop Request',
      type: 'Hardware',
      submittedDate: '2026-11-15',
      description: 'Requesting a new laptop for development purposes.',
      status: 'Submitted',
    },
    {
      id: 102,
      employeeName: 'Priya Nair',
      department: 'QA',
      title: 'Annual Leave',
      type: 'Leave',
      submittedDate: '2026-11-10',
      description: 'Requesting annual leave for vacation.',
      status: 'Under Review',
    },
    {
      id: 103,
      employeeName: 'Arjun Rao',
      department: 'Development',
      title: 'Software Access',
      type: 'Software',
      submittedDate: '2026-11-12',
      description: 'Requesting access to new software tools.',
      status: 'Approved',
    },
    {
      id: 104,
      employeeName: 'Sneha Patel',
      department: 'Finance',
      title: 'Work From Home',
      type: 'Leave',
      submittedDate: '2026-11-14',
      description: 'Requesting to work from home for the day.',
      status: 'Rejected',
    },
    {
      id: 105,
      employeeName: 'Rahul Sharma',
      department: 'IT',
      title: 'Monitor Request',
      type: 'Hardware',
      submittedDate: '2026-12-16',
      description: 'Requesting an additional monitor for development work.',
      status: 'Under Review',
    },
    {
      id: 106,
      employeeName: 'Priya Nair',
      department: 'QA',
      title: 'Sick Leave',
      type: 'Leave',
      submittedDate: '2026-12-15',
      description: 'Requesting sick leave due to health reasons.',
      status: 'Submitted',
    },
    {
      id: 107,
      employeeName: 'Arjun Rao',
      department: 'Development',
      title: 'Software Licence',
      type: 'Software',
      submittedDate: '2026-12-14',
      description: 'Requesting a software licence for project development.',
      status: 'Rejected',
    },
    {
      id: 108,
      employeeName: 'Sneha Patel',
      department: 'Finance',
      title: 'Expense Claim',
      type: 'Reimbursement',
      submittedDate: '2026-12-13',
      description: 'Requesting reimbursement for business travel expenses.',
      status: 'Approved',
    },
    {
      id: 109,
      employeeName: 'Rahul Sharma',
      department: 'IT',
      title: 'Work From Home',
      type: 'Remote Work',
      submittedDate: '2026-12-12',
      description: 'Requesting permission to work from home for two days.',
      status: 'Approved',
    },
    {
      id: 110,
      employeeName: 'Kiran Reddy',
      department: 'HR',
      title: 'Annual Leave',
      type: 'Leave',
      submittedDate: '2026-12-11',
      description: 'Requesting annual leave for personal reasons.',
      status: 'Submitted',
    },
    {
      id: 111,
      employeeName: 'Meera Iyer',
      department: 'Marketing',
      title: 'Laptop Replacement',
      type: 'Hardware',
      submittedDate: '2026-12-10',
      description: 'Requesting a replacement laptop for work.',
      status: 'Under Review',
    },
    {
      id: 112,
      employeeName: 'David Thomas',
      department: 'Operations',
      title: 'Business Travel',
      type: 'Travel',
      submittedDate: '2026-12-09',
      description: 'Requesting approval for upcoming business travel.',
      status: 'Submitted',
    }
  ];

  getRequests(): RequestInterface[] {
    return this.requests;
  }

  getRequestsByEmployee(employeeName: string): RequestInterface[] {
    return this.requests.filter(
      requestItem => requestItem.employeeName === employeeName
    );
  }

  addRequest(requestData: {title:string,type:string,description:string}){
    
    const today = new Date();

    const submittedDate = [
      today.getFullYear(),
      String(today.getMonth()+1).padStart(2,'0'),
      String(today.getDate()).padStart(2,'0')
    ].join('-');

    const newRequest: RequestInterface = {
      id: Math.max(...this.requests.map(request => request.id),0) + 1,
      title: requestData.title,
      type: requestData.type,
      description: requestData.description,
      submittedDate: submittedDate,
      employeeName: 'Rahul Sharma',
      department: 'IT',
      status: 'Submitted'
    };

    this.requests.push(newRequest);
  }
}