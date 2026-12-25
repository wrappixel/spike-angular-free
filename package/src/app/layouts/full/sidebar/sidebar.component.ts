import { Component, input, output } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import { BrandingComponent } from './branding.component';

@Component({
  selector: 'app-sidebar',
  imports: [BrandingComponent, TablerIconComponent],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  readonly showToggle = input(true);
  readonly toggleMobileNav = output<void>();
}
