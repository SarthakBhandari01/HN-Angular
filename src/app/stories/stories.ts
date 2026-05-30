import { ChangeDetectorRef, Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Item } from '../item/item';
import { HackerNewsApiService } from '../services/hackernews-api';

@Component({
  selector: 'app-stories',
  imports: [Item],
  templateUrl: './stories.html',
  styleUrl: './stories.scss',
})
export class Stories {
  items: any;
  loading = true;

  constructor(
    private hackerNewsApiService: HackerNewsApiService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.hackerNewsApiService.fetchStories('news', 1).subscribe({
      next: (data) => {
        this.items = data;
        this.loading = false;

        this.cdr.detectChanges(); //force ui refresh

        console.log(data);
        console.log(this.loading);
      },
      error: (error) => {
        this.loading = false;
        console.log('Error fetching stories', error);
      },
    });
  }
}
