import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { ClientPageComponent } from './client-page/client-page.component';
import { MeetingsPageComponent } from './meetings-page/meetings-page.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ClientPageComponent,
    MeetingsPageComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
