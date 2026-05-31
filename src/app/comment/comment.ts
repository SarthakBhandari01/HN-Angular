import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-comment',
  imports: [RouterLink],
  templateUrl: './comment.html',
  styleUrl: './comment.scss',
})
export class Comment {
  @Input() comment: any;
  collapse: boolean = false;

  constructor() {}

  ngOnInit() {
    this.collapse = false;
  }
}
