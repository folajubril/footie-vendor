'use client';

import Orders from '@/components/Orders';
import DashboardLayout from '@/components/Layouts/DashboardLayout';

export default function OrdersPage() {
    return (
        <DashboardLayout>
            <Orders />
        </DashboardLayout>
    );
}
