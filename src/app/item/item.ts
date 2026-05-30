import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-item',
  imports: [NgIf],
  templateUrl: './item.html',
  styleUrl: './item.scss',
})
export class Item {
  @Input() item: any;

  constructor() {}

  ngOnInit() {}
}
