import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

import { RestaurantService } from '../../services/restaurant.service';
import { RestaurantModalComponent } from '../../components/restaurant-modal/restaurant-modal.component';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ],
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss']
})
export class FavoritesPage {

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