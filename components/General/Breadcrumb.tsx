import React from 'react';
import Link from 'next/link';
import ChevronDownNoOutline from '@/components/SVG/chevronDownNoOutline'; // Using existing chevron, can rotate if needed or use a different one

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
    return (
        <nav className="flex items-center gap-2 text-sm">
            {items.map((item, index) => {
                const isLast = index === items.length - 1;
                return (
                    <React.Fragment key={index}>
                        <div className={`flex items-center gap-2 ${isLast ? 'text-[#0A0D14] font-medium' : 'text-[#868C98]'}`}>
                            {/* Icon for the first item if needed, or just text. Design shows "Inventory > Create Inventory" 
                        Process: Inventory icon -> Inventory -> chevron -> Create Inventory.
                        For now, just text links.
                    */}
                            {item.href && !isLast ? (
                                <Link href={item.href} className="hover:text-[#0A0D14] transition-colors">
                                    {item.label}
                                </Link>
                            ) : (
                                <span>{item.label}</span>
                            )}
                        </div>
                        {!isLast && (
                            <div className="-rotate-90">
                                <ChevronDownNoOutline width="8" height="8" fill="#868C98" />
                            </div>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
}
