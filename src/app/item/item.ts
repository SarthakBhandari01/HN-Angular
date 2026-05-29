import { Component, Input } from '@angular/core';

@Component({
  selector: 'item',
  imports: [],
  templateUrl: './item.html',
  styleUrl: './item.scss',
})
export class Item {
  @Input() itemID: number | null = null;

  constructor() {}

  ngOnInit() {}
}
