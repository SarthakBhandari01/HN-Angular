import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-item',
  imports: [NgIf, RouterLink],
  templateUrl: './item.html',
  styleUrl: './item.scss',
})
export class Item {
  @Input() item: any;

  constructor() {}

  ngOnInit() {}
}
