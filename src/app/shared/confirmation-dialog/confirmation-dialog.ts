import { Component , Input , Output , EventEmitter} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-confirmation-dialog',
  styleUrl: './confirmation-dialog.css',
  templateUrl: './confirmation-dialog.html',
})
export class ConfirmationDialog {

  @Input() isOpen: boolean = false;
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() confirmText: string = 'Confirm';
  @Input() isReject: boolean = false;

  @Output() confirm = new EventEmitter<string>();
  @Output() cancel = new EventEmitter<void>();

  rejectionReason: string = '';

  showReasonError: boolean = false;

  onConfirm() {

    const reason = this.rejectionReason.trim();

    if(this.isReject && !reason) {
      this.showReasonError = true;
      return;
    }

    this.showReasonError = false;
    this.confirm.emit(reason);

  }

}
