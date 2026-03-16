import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Backup } from './backup/backup';
import { Kalata } from './kalata/kalata';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { guardGuard } from './guard-guard';
import { Profile } from './profile/profile';

export const routes: Routes = [
    { path: "", component: Home },
    { path: "login", component: Login },
    { path: "register", component: Signup },
    { path: "profile", component: Profile, canActivate: [guardGuard] },
    { path: "cart", component: Kalata, canActivate: [guardGuard] },
    { path: "kalata", redirectTo: "cart" },
    { path: "**", component: Backup },
];
