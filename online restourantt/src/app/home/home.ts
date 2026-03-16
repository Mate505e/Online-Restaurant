import { Component, signal } from '@angular/core';
import { Service } from '../service';
import { FormsModule } from '@angular/forms';
import { Categories } from '../categories/categories';
import { Products } from '../products';
import { CategoriesFilter } from '../categories-filter';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [FormsModule, Categories],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(public service: Service, public router: Router) {
    this.showProducts();
    this.loadCartCount();
    this.listenToCategory();
  }

  spiciness: string = "";
  nuts: string = "";
  vegeterian: string = "";
  activeCategory: number | string = 0;
  allproducts = signal<Products[]>([]);

  showProducts() {
    this.service.products().subscribe((data: Products[]) => {
      console.log(data);
      this.allproducts.set(data);
    });
  }

  listenToCategory() {
    this.service.gadamcemi.subscribe((id: number) => id == 0 ? this.showProducts() :
      this.service.catid(id).subscribe((data: CategoriesFilter) => this.allproducts.set(data.products)));
  }

  filter() {
    if (this.spiciness == "-1") {
      this.spiciness = "";
    }
    if (this.activeCategory == 0) {
      this.activeCategory = "";
    }
    this.service.filterFoods(this.spiciness, this.nuts, this.vegeterian, this.activeCategory).subscribe((data: any) => {
      console.log(data);
      this.allproducts.set(data);
    });
  }

  loadCartCount() {
    this.service.kalata().subscribe((data: any) => {
      this.service.trailer.next(data.length);
    });
  }

  addToCart(item: any) {
    if (this.service.cookies.check("user")) {
      let info = {
        "quantity": 1,
        "price": item.price,
        "productId": item.id
      };

      this.service.kalata().subscribe((cartData: any) => {
        let existingItem = cartData.find((cartItem: any) => cartItem.product.id == item.id);

        if (existingItem) {
          existingItem.quantity++;
          this.service.updateBasket({
            "quantity": existingItem.quantity,
            "price": item.price,
            "productId": item.id
          }).subscribe(() => {
            this.service.kalata().subscribe((data: any) => {
              let totalItems = 0;
              data.forEach((x: any) => totalItems += x.quantity);
              this.service.updateCartCount(totalItems);
            });
          });
        } else {
          this.service.addToCart(info).subscribe(() => {
            alert(`${item.name} has been added to your cart!`);
            this.service.kalata().subscribe((data: any) => {
              let totalItems = 0;
              data.forEach((x: any) => totalItems += x.quantity);
              this.service.updateCartCount(totalItems);
            });
          });
        }
      });

    } else {
      alert("Please log in to add items to your cart.");
      this.router.navigate(["/register"]);
    }
  }
}
