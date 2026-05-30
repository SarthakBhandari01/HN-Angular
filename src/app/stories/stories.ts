import { ChangeDetectorRef, Component } from '@angular/core';
import { Item } from '../item/item';
import { HackerNewsApiService } from '../services/hackernews-api';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-stories',
  imports: [Item, RouterLink],
  templateUrl: './stories.html',
  styleUrl: './stories.scss',
})
export class Stories {
  pageSub: any;
  typeSub: any;

  items: any[] = [];
  loading = true;

  storiesType: any;
  pageNum: number = 1;
  listStart: number = 1;

  constructor(
    private hackerNewsApiService: HackerNewsApiService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.typeSub = this.route.data.subscribe((data: any) => {
      this.storiesType = data.storiesType;
    });

    this.pageSub = this.route.params.subscribe((params) => {
      this.pageNum = params['page'] ? Number(params['page']) : 1;

      this.hackerNewsApiService.fetchStories(this.storiesType, this.pageNum).subscribe({
        next: (data) => {
          this.items = data;
          this.loading = false;
          this.listStart = (this.pageNum - 1) * 30 + 1;

          this.cdr.detectChanges(); //force ui refresh
        },

        error: (error) => {
          this.loading = false;
          console.log('Error fetching stories', error);
        },

        complete: () => {
          window.scrollTo(0, 0);
        },
      });
    });
  }

  ngOnDestroy() {
    this.pageSub?.unsubscribe();
    this.typeSub?.unsubscribe();
  }
}
