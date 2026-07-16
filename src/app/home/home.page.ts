import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

import { RestaurantService } from '../services/restaurant.service';
import { RestaurantModalComponent } from '../components/restaurant-modal/restaurant-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {

  constructor(
    public restaurantService: RestaurantService,
    private modalController: ModalController
  ) { }

  async openRestaurant(id: number) {

    const modal = await this.modalController.create({

      component: RestaurantModalComponent,

      componentProps: {

        restaurantId: id

      }

    });

    await modal.present();

  }

}