import { Component } from '@angular/core';
import { Button } from "primeng/button";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [Button, RouterLink],
  templateUrl: './navbar.component.html',
  standalone: true
})
export class navbar {

}