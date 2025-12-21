export class SubscriptionPlan {
    subscriptionPlanGuid: any;
    name?: string;
    durationDays: number = 0;
    price: number = 0.0;
    status?: 'Active' | 'Inactive' | 'Archived';
    lastModified: Date = new Date();
}
