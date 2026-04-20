import { FlowbiteService } from './core/services/flowbite-servives';
import { Component, Inject, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { Navbar } from './layouts/navbar/navbar';
import { Footer } from './layouts/footer/footer';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { HeaderComponent } from "./layouts/header/header.component";
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, NgxSpinnerModule, HeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('e-commerce');
  constructor(private flowbiteService: FlowbiteService , private spinner: NgxSpinnerService,
  @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if(isPlatformBrowser(this.platformId)){
      this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

    this.spinner.show('main-spinner');

    setTimeout(() => {
      this.spinner.hide('main-spinner');
    }, 2000);
    }
  }
}
