import { Component, output } from '@angular/core';

@Component({
  selector: 'app-show-button',
  imports: [],
  templateUrl: './show-button.html',
  styleUrl: './show-button.scss',
})
export class ShowButton {
  clicked = output<void>();

  onClick() {
    this.clicked.emit();
  }
}
