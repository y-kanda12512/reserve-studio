"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type BreadcrumbsProps = {
    breadcrumbMap: Record<string, string>;
};

function getLabelFromMap(path: string, breadcrumbMap: Record<string, string>): string {
    const segments = path.split("/");
    while (segments.length > 1) {
        const candidate = segments.join("/");
        if (breadcrumbMap[candidate]) return breadcrumbMap[candidate];
        segments.pop();
    };
    return breadcrumbMap["/" + segments[0]] ?? path;
};

export default function Breadcrumbs({ breadcrumbMap }: BreadcrumbsProps) {
    const pathname = usePathname();
    const filteredPaths = pathname.split("/").filter(Boolean);
    const topPath = "/" + filteredPaths[0];
    const crumbs = filteredPaths.map((_, idx, arr) => {
        const fullPath = "/" + arr.slice(0, idx + 1).join("/");
        return {
            href: fullPath,
            label: getLabelFromMap(fullPath, breadcrumbMap),
        };
    });

    let prevLabel = breadcrumbMap[topPath];

    return (
        <nav aria-label="breadcrumb" className="text-sm text-gray-600 mt-2">
            <ol className="flex flex-wrap items-center space-x-1">
                <li className="flex items-center text-gray-600">{breadcrumbMap[topPath]}</li>
                {crumbs.slice(1).map((crumb, idx) => {
                    if (crumb.label === prevLabel) {
                        return null;
                    };
                    prevLabel = crumb.label;

                    return (
                        <li key={crumb.href} className="flex items-center">
                            <span className="mx-1 text-gray-400">›</span>
                            {idx === crumbs.length - 2 ? (
                                <span className="text-accent font-semibold">{crumb.label}</span>
                            ) : (
                                <Link href={crumb.href} className="hover:text-accent">
                                    {crumb.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};
