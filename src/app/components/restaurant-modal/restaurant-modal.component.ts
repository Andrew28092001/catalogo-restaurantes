import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';

import { Restaurant } from '../../models/restaurant.model';
import { RestaurantService } from '../../services/restaurant.service';

@Component({
  selector: 'app-restaurant-modal',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ],
  templateUrl: './restaurant-modal.component.html',
  styleUrls: ['./restaurant-modal.component.scss']
})
export class RestaurantModalComponent implements OnInit {

  @Input()
  restaurantId!: number;

  restaurant?: Restaurant;

  constructor(
    private modalController: ModalController,
    public restaurantService: RestaurantService
  ) { }

  ngOnInit(): void {

    this.restaurant = this.restaurantService.getById(this.restaurantId);

  }

  toggleFavorite(): void {

    if (this.restaurant) {

      this.restaurantService.toggleFavorite(this.restaurant.id);

    }

  }

  close(): void {

    this.modalController.dismiss();

  }

}