import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-rule-item',
  templateUrl: './rule-item.component.html',
  styleUrls: ['./rule-item.component.scss'],
  standalone:false
})
export class RuleItemComponent  implements OnInit {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() icon: string = 'checkmark';

  constructor() { }

  ngOnInit() {}

}
