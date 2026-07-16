import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonContent,
  IonList,
  IonListHeader,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonBadge,
  IonRouterOutlet
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';

import {
  restaurantOutline,
  restaurantSharp,
  heartOutline,
  heartSharp
} from 'ionicons/icons';

import { RestaurantService } from './services/restaurant.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,

    IonApp,
    IonSplitPane,
    IonMenu,
    IonContent,
    IonList,
    IonListHeader,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonBadge,
    IonRouterOutlet
  ]
})
export class AppComponent {

  public appPages = [

    {
      title: 'Restaurantes',
      url: '/home',
      icon: 'restaurant'
    },

    {
      title: 'Favoritos',
      url: '/favorites',
      icon: 'heart'
    }

  ];

  constructor(
    public restaurantService: RestaurantService
  ) {

    addIcons({

      restaurantOutline,
      restaurantSharp,

      heartOutline,
      heartSharp

    });

  }

}