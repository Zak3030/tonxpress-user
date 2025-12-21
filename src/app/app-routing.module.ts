import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotfoundComponent } from './demo/components/notfound/notfound.component';
import { AppLayoutComponent } from "./layout/app.layout.component";
import { LandingComponent } from './demo/components/landing/landing.component';

@NgModule({
    imports: [
        RouterModule.forRoot([
            {
                path: '', component: LandingComponent,
                children: [
                    { path: '', loadChildren: () => import('./demo/components/landing/landing.module').then(m => m.LandingModule) },
                ],
            },
            { path: 'auth', loadChildren: () => import('./pages/auth/auth.module').then(m => m.AuthModule) },
            {
                path: '', component: AppLayoutComponent,
                children: [
                    { path: 'main/dashboard', loadChildren: () => import('./pages/main/dashboard/dashboard.module').then(m => m.DashboardModule) },
                    { path: 'main/items', loadChildren: () => import('./pages/main/Item/Item.module').then(m => m.ItemModule) },
                    { path: 'main/trip/requests', loadChildren: () => import('./pages/main/trip-request/trip-request.module').then(m => m.TripRequestModule) },
                    { path: 'main/trips', loadChildren: () => import('./pages/main/trip/trip.module').then(m => m.TripModule) },
                    { path: 'main/corporations', loadChildren: () => import('./pages/main/corporation/corporation.module').then(m => m.CorporationModule) },
                    { path: 'main/wallet', loadChildren: () => import('./pages/main/wallet/wallet.module').then(m => m.WalletModule) },
                    { path: 'main/subscriptions', loadChildren: () => import('./pages/main/subscription/subscription.module').then(m => m.SubscriptionModule) },
                    { path: 'configuration/document-type', loadChildren: () => import('./pages/configuration/document-type/document-type.module').then(m => m.DocumentTypeModule) },
                    { path: 'configuration/payment-method', loadChildren: () => import('./pages/configuration/payment-method/payment-method.module').then(m => m.PaymentMethodModule) },
                    { path: 'configuration/subscription-plan', loadChildren: () => import('./pages/configuration/subscription-plan/subscription-plan.module').then(m => m.SubscriptionPlanModule) },
                    { path: 'configuration/vehicle-type', loadChildren: () => import('./pages/configuration/vehicle-type/vehicle-type.module').then(m => m.VehicleTypeModule) },
                    { path: 'authorization/forbidden', loadChildren: () => import('./pages/forbidden/forbidden.module').then(m => m.ForbiddenModule) },
                ],
            },
            { path: '', component: NotfoundComponent },
            { path: '**', redirectTo: '' },
        ], { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', onSameUrlNavigation: 'reload' })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
