import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutService } from 'src/app/layout/service/app.layout.service';

@Component({
    selector: 'app-landing',
    templateUrl: './landing.component.html',
    styles: [`@keyframes truck-left {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100vw); }
}
@keyframes truck-right {
  0% { transform: translateX(100vw); }
  100% { transform: translateX(-100%); }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}
@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}
@keyframes drift {
  0% { transform: translate(0, 0) rotate(0deg); }
  100% { transform: translate(100px, -100px) rotate(360deg); }
}

.animate-truck-left { animation: truck-left 25s linear infinite; }
.animate-truck-right { animation: truck-right 30s linear infinite reverse; }
.animate-float { animation: float 6s ease-in-out infinite; }
.animate-float-slow { animation: float 10s ease-in-out infinite; }
.animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
.animate-drift { animation: drift 20s linear infinite; }
.particle {
  width: 8px; height: 8px; background: #fb923c; border-radius: 50%; opacity: 0.4;
} `]
})
export class LandingComponent {
    constructor(public layoutService: LayoutService, public router: Router) { }
    mobileMenu = false;

  testimonials = [
    { quote: '“LoadZap saved us ₹18 lakh last quarter. Best decision ever!”', author: 'Rajesh Kumar', company: 'ITC Ltd' },
    { quote: '“From 3 days to 30 seconds to book a truck. Game changer.”', author: 'Priya Sharma', company: 'Adani Logistics' },
    { quote: '“Finally a platform that understands Indian freight!”', author: 'Vikram Singh', company: 'Tata Motors' }
  ];
}
