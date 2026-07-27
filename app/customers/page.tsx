'use client';

import Customers from '@/components/Customers';
import DashboardLayout from '@/components/Layouts/DashboardLayout';

export default function CustomersPage() {
    return (
        <DashboardLayout>
            <Customers />
        </DashboardLayout>
    );
}
