import { Component, Input, Output, EventEmitter} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-create-request',
  styleUrl: './create-request.css',
  templateUrl: './create-request.html',
})
export class CreateRequestComponent {

  requestTitle: string = '';
  requestType: string = '';
  requestDescription: string = '';
  @Output() closeForm = new EventEmitter<void>();

  @Output() submitRequest = new EventEmitter<{
    title: string;
    type: string;
    description: string;
  }>();

  onSubmit(form: NgForm) {
    if(form.invalid) {
      return;
    }

    this.submitRequest.emit({
      title: this.requestTitle.trim(),
      type: this.requestType.trim(),
      description: this.requestDescription.trim()
    });
  }

}
