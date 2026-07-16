import { Injectable } from '@angular/core';
import { Restaurant } from '../models/restaurant.model';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {

  private restaurants: Restaurant[] = [

    {
      id: 1,
      name: 'La Toscana',
      cuisine: 'Italiana',
      description: 'Especialistas en pizzas artesanales y pastas.',
      image: 'assets/restaurants/toscana.jpg',
      favorite: false
    },

    {
      id: 2,
      name: 'Sakura',
      cuisine: 'Japonesa',
      description: 'Sushi, ramen y cocina tradicional japonesa.',
      image: 'assets/restaurants/sakura.jpg',
      favorite: true
    },

    {
      id: 3,
      name: 'El Rancho',
      cuisine: 'Parrilla',
      description: 'Carnes a la parrilla y comida típica.',
      image: 'assets/restaurants/rancho.jpg',
      favorite: false
    }

  ];

  constructor() { }

  getAll(): Restaurant[] {
    return this.restaurants;
  }

  getById(id: number): Restaurant | undefined {
    return this.restaurants.find(r => r.id === id);
  }

  toggleFavorite(id: number): void {

    const restaurant = this.getById(id);

    if (restaurant) {
      restaurant.favorite = !restaurant.favorite;
    }

  }

  getFavorites(): Restaurant[] {
    return this.restaurants.filter(r => r.favorite);
  }

}