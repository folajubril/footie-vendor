'use client';

import Inventory from '@/components/Inventory';
import DashboardLayout from '@/components/Layouts/DashboardLayout';

export default function InventoryPage() {
    return (
        <DashboardLayout>
            <Inventory />
        </DashboardLayout>
    );
}
