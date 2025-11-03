import { Component } from '@angular/core';
import { ClientPageComponent } from '../client-page/client-page.component';

@Component({
  selector: 'app-meetings-page',
  templateUrl: './meetings-page.component.html',
  styleUrls: ['./meetings-page.component.css']
})
export class MeetingsPageComponent {
  meetings = [
    {
      clientName: "Jacob",
      job: "Apartment Complex",
      meetingTime: "jacobdoesit@gmail.com",
      phoneNumber: 13248622746,
    },
    {
      clientName: "Adam",
      job: "Home Remodel",
      meetingTime: "adamdoesit@gmail.com",
      phoneNumber: 19289465473,
    },
    {
      clientName: "Blake",
      job: "Auditorium",
      meetingTime: "blakedoesit@gmail.com",
      phoneNumber: 19491842387,
    },
    {
      clientName: "Claire",
      job: "Hotel Lobby",
      meetingTime: "clairedoesit@gmail.com",
      phoneNumber: 14072845672,
    },
    {
      clientName: "Bob",
      job: "Parking Garage",
      meetingTime: "bobdoesit@gmail.com",
      phoneNumber: 12728194305,
    }
  ]

}
