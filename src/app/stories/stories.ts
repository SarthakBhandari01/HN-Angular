import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Item } from '../item/item';

@Component({
  selector: 'app-stories',
  imports: [NgFor, Item],
  templateUrl: './stories.html',
  styleUrl: './stories.scss',
})
export class Stories {
  items: number[];
  constructor() {
    this.items = Array(30);
  }

  ngOnInit() {}
}
