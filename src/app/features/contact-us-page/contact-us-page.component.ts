import { Component} from '@angular/core';
import { PageHeaderComponent } from "../../shared/page-header/page-header.component";


@Component({
  selector: 'app-contact-us-page',
  imports: [PageHeaderComponent],
  templateUrl: './contact-us-page.component.html',
  styleUrl: './contact-us-page.component.css',
})
export class ContactUsPageComponent {

  pageTitle = 'Contact Us';
  pageDescription = "We 'd love to hear from you. Get in touch with our team.";
  breadCrumbs = [];
  
}
