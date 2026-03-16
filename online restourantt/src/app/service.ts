import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { Products } from './products';
import { CategoriesFilter } from './categories-filter';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class Service {

  constructor(private http: HttpClient, public cookies: CookieService) { }

  registerLogic(item: any) {
    return this.http.post("https://api.everrest.educata.dev/auth/sign_up", item);
  }

  LoginLogic(item: any) {
    return this.http.post("https://api.everrest.educata.dev/auth/sign_in", item);
  }

  profileInfo() {
    return this.http.get("https://api.everrest.educata.dev/auth", { headers: { Authorization: `Bearer ${this.cookies.get("user")}` } });
  }

  public trailer: Subject<number> = new Subject();
  public gadamcemi: Subject<any> = new Subject();

  private cartCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCount.asObservable();

  updateCartCount(count: number) {
    this.cartCount.next(count);
  }

  products() {
    return this.http.get<Products[]>("https://restaurant.stepprojects.ge/api/Products/GetAll");
  }

  categories() {
    return this.http.get("https://restaurant.stepprojects.ge/api/Categories/GetAll");
  }

  catid(id: any) {
    return this.http.get<CategoriesFilter>(`https://restaurant.stepprojects.ge/api/Categories/GetCategory/${id}`);
  }

  filterFoods(spiciness: any, nuts: any, vegetarian: any, category: any) {
    return this.http.get(`https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${vegetarian}&nuts=${nuts}&spiciness=${spiciness}&categoryId=${category}`);
  }

  addToCart(info: any) {
    return this.http.post("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", info);
  }

  damateba(info: any) {
    return this.addToCart(info);
  }

  kalata() {
    return this.http.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll");
  }

  removeFromCart(id: any) {
    return this.http.delete(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`);
  }

  washla(id: any) {
    return this.removeFromCart(id);
  }

  updateBasket(info: any) {
    return this.http.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", info);
  }

  ganaxleba(info: any) {
    return this.updateBasket(info);
  }
}
