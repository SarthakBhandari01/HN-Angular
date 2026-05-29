import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Stories } from './stories/stories';

@Component({
  encapsulation: ViewEncapsulation.None,
  selector: 'app-root',
  imports: [RouterOutlet, Header, Stories],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('hacker-news');
}
