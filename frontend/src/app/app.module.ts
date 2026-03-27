import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import {FormsModule} from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideHttpClient, withFetch } from '@angular/common/http'; // Import du withFetch

import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { ListeusersComponent } from './listeusers/listeusers.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { AuthGuard } from './auth.guard';
import { HomeComponent } from './home/home.component';
import { ReactiveFormsModule } from '@angular/forms'; 
import { MenuComponent } from './menu/menu.component';

import { EntreeComponent } from './entree/entree.component';
import { AdminMenuComponent } from './admin-menu/admin-menu.component';
import { AdminComponent } from './admin/admin.component';
import { LivreurComponent } from './livreur/livreur.component';
import { ClientComponent } from './client/client.component';
import { LoginclientComponent } from './loginclient/loginclient.component';
import { LoginlivreurComponent } from './loginlivreur/loginlivreur.component';
import { OrderComponent } from './order/order.component'; 
import { profile } from 'console';
import { PlatsComponent } from './plats/plats.component';
import { DessertComponent } from './desserts/desserts.component';
import { ProfilComponent } from './profil/profil.component';

import { BoissonComponent } from './boisson/boisson.component';
import { SafeUrlPipe } from './safe-url.pipe';

import { ClientProfileComponent } from './client-profile/client-profile.component';
import { LivreurProfileComponent } from './livreur-profile/livreur-profile.component';
import { FeedbackComponent } from './feedback/feedback.component';



@NgModule({
  declarations: [
    AppComponent,
    RegisterComponent,
    LoginComponent,
    ListeusersComponent,
    UpdateUserComponent,
    HomeComponent,
    MenuComponent,
    EntreeComponent,
    AdminMenuComponent,
    AdminComponent,
    LivreurComponent,
    ClientComponent,
    LoginclientComponent,
    LoginlivreurComponent,
    DessertComponent,
    ProfilComponent,
    OrderComponent,
    PlatsComponent,
    BoissonComponent,
    SafeUrlPipe,
    
    ClientProfileComponent,
    LivreurProfileComponent,
    FeedbackComponent,
   

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule ,
    FormsModule
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withFetch()) ,
    provideClientHydration(),
    AuthGuard// Ajoutez withFetch ici

  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
