import { ChangeDetectorRef, Component } from '@angular/core';
import { HackerNewsApiService } from '../services/hackernews-api';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { Item } from '../item/item';
import { CommentTree } from '../comment-tree/comment-tree';

@Component({
  selector: 'app-item-comments',
  imports: [NgIf, Item, RouterLink, CommentTree],
  templateUrl: './item-comments.html',
  styleUrl: './item-comments.scss',
})
export class ItemComments {
  sub: any;
  item: any;

  constructor(
    private hackerNewsApiService: HackerNewsApiService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.sub = this.route.params.subscribe((params) => {
      let itemID = Number(params['id']);

      this.hackerNewsApiService.fetchComments(itemID).subscribe({
        next: (data) => {
          console.log(data);
          this.item = data;
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.log('Could not load item ' + itemID);
        },
      });
    });
  }
}
