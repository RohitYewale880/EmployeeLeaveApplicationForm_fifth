import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'EmployeeLeaveApplicationForm_fifth';
  @ViewChild('empform') empform!: NgForm
  fdate!:string
  tdate!:string

  onSubmit() {
    if (this.empform.invalid) {
      this.empform.control.markAllAsTouched()
    } else {
      let getconfirm = confirm(`Form is valid now save your data...`)
      if (getconfirm) {
        this.empform.reset()
      }
    }
  }
}
