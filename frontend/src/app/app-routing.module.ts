import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { LoginclientComponent } from './loginclient/loginclient.component';
import { ListeusersComponent } from './listeusers/listeusers.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { AuthGuard } from './auth.guard';
import { HomeComponent } from './home/home.component';
import { MenuComponent } from './menu/menu.component';
import { EntreeComponent } from './entree/entree.component';
import { AdminMenuComponent } from './admin-menu/admin-menu.component';
import { LoginlivreurComponent } from './loginlivreur/loginlivreur.component';
import { AdminComponent } from './admin/admin.component';
import { ClientComponent } from './client/client.component';
import { LivreurComponent } from './livreur/livreur.component';
import { PlatsComponent } from './plats/plats.component';
import { ProfilComponent } from './profil/profil.component';
import { OrderComponent } from './order/order.component';
import { DessertComponent } from './desserts/desserts.component';
import { BoissonComponent } from './boisson/boisson.component';

import { ClientProfileComponent } from './client-profile/client-profile.component';
import { LivreurProfileComponent } from './livreur-profile/livreur-profile.component';
import { FeedbackComponent } from './feedback/feedback.component';



const routes: Routes = [
  // Redirection vers /home par défaut
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // Routes spécifiques
  { path: 'register', component: RegisterComponent },
  { path: 'loginclient', component: LoginclientComponent },
  { path: 'loginlivreur', component: LoginlivreurComponent },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'client', component: ClientComponent },
  { path: 'livreur', component: LivreurComponent },
  { path: 'profil', component: ProfilComponent },
  { path: 'order', component: OrderComponent},
  { path: 'listeusers', component: ListeusersComponent },
  { path: 'users/update/:id', component: UpdateUserComponent },
  { path: 'entree', component:EntreeComponent }, 
  { path: 'plats', component:PlatsComponent },
  { path: 'desserts', component:DessertComponent },
  { path: 'boisson', component:BoissonComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'admin-menu', component: AdminMenuComponent },
  { path: 'feedback', component: FeedbackComponent },
  { path: 'client-profile', component: ClientProfileComponent },
  { path: 'livreur-profile', component: LivreurProfileComponent },
  // Ajout de la route /home
  { path: 'home', component: HomeComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
