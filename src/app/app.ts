import { Component, Signal, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShowButton } from './components/show-button/show-button';
import { Heart } from './components/heart/heart';

@Component({
  selector: 'app-root',
  imports: [ShowButton, Heart],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('heart-for-her');
  showHeart = signal<boolean>(false);

  btnClick() {
    this.showHeart.set(!this.showHeart());
  }
}
