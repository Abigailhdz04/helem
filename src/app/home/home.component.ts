import { Component, OnInit } from '@angular/core';
import { ListService } from '../services/lists.services';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  animations: [
    trigger('enterState', [
      transition("* => *", [
        query(':enter', [
          style({ transform: 'translateX(-100%)', opacity: 0 }),
          stagger(50, [
            animate(200, style({ transform: 'translateX(0)', opacity: 1 }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {
  public message = 'Angular Universal';

  constructor(public lists: ListService) { }

  ngOnInit(): void {
  }
}