import { Component } from '@angular/core';

@Component({
  selector: 'app-client-page',
  templateUrl: './client-page.component.html',
  styleUrls: ['./client-page.component.css']
})
export class ClientPageComponent {

  clients = [
    {
      name: "Jacob",
      company: "Jacob's Construction",
      email: "jacobdoesit@gmail.com",
      phoneNumber: 13248622746,
    },
    {
      name: "Adam",
      company: "Adam's Construction",
      email: "adamdoesit@gmail.com",
      phoneNumber: 19289465473,
    },
    {
      name: "Blake",
      company: "Blake's Construction",
      email: "blakedoesit@gmail.com",
      phoneNumber: 19491842387,
    },
    {
      name: "Claire",
      company: "Claire's Construction",
      email: "clairedoesit@gmail.com",
      phoneNumber: 14072845672,
    },
    {
      name: "Bob",
      company: "Bob's Construction",
      email: "bobdoesit@gmail.com",
      phoneNumber: 12728194305,
    }
  ]

}
