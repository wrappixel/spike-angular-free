import { Component, ViewEncapsulation, output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TablerIconComponent } from '@tabler/icons-angular';

import { MaterialModule } from 'src/app/material.module';

@Component({
  selector: 'app-header',
  imports: [RouterModule, TablerIconComponent, MaterialModule],
  templateUrl: './header.component.html',
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent {
  readonly toggleMobileNav = output<void>();
}
