import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Displays the footer of the portfolio application.
 */
@Component({
  selector: 'app-footer',
  imports: [TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {

}
