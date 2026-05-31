import { NgForOf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Comment } from '../comment/comment';

@Component({
  selector: 'app-comment-tree',
  imports: [NgForOf, Comment],
  templateUrl: './comment-tree.html',
  styleUrl: './comment-tree.scss',
})
export class CommentTree {
  @Input() commentTree: any;

  constructor() {}

  ngOnInit() {}
}
