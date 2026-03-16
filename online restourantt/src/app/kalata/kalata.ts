import { Component, signal } from '@angular/core';
import { Service } from '../service';

@Component({
  selector: 'app-kalata',
  imports: [],
  templateUrl: './kalata.html',
  styleUrl: './kalata.css',
})
export class Kalata {
  constructor(public service: Service) {
    this.loadCartItems();
    this.refreshCartCount();
  }

  showAllKalata() {
    this.service.kalata().subscribe((data: any) => {
      this.service.trailer.next(data.length);
    });
  }

  cartItems = signal<any[]>([]);

  loadCartItems() {
    this.service.kalata().subscribe((data: any) => {
      console.log(data);
      this.cartItems.set(data);
    });
  }

  refreshCartCount() {
    this.service.kalata().subscribe((data: any) => {
      this.service.trailer.next(data.length);
    });
  }

  increase(item: any) {
    item.quantity++;
    let info = {
      "quantity": item.quantity,
      "price": item.price,
      "productId": item.product.id
    };

    this.service.updateBasket(info).subscribe(() => {
      this.service.kalata().subscribe((data: any) => {
        let totalItems = 0;
        data.forEach((x: any) => totalItems += x.quantity);
        this.service.updateCartCount(totalItems);
      });
    });
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      let info = {
        "quantity": item.quantity,
        "price": item.price,
        "productId": item.product.id
      };

      this.service.updateBasket(info).subscribe(() => {
        this.service.kalata().subscribe((data: any) => {
          let totalItems = 0;
          data.forEach((x: any) => totalItems += x.quantity);
          this.service.updateCartCount(totalItems);
        });
      });
    }
  }

  removeItem(id: any) {
    this.service.removeFromCart(id).subscribe(() => {
      this.loadCartItems();
      this.service.kalata().subscribe((data: any) => {
        this.service.updateCartCount(data.length);
      });
    });
  }
}
