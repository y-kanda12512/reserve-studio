"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type BreadcrumbsProps = {
    breadcrumbMap: Record<string, string>;
};

const isUuid = (s: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);

function getLabelFromMap(path: string, breadcrumbMap: Record<string, string>): string {
    const segments = path.split("/").filter(Boolean);

    for (let i = segments.length; i > 0; i--) {
        const candidate =
            "/" +
            segments
                .slice(0, i)
                .filter((s) => !isUuid(s))
                .join("/");

        if (breadcrumbMap[candidate]) return breadcrumbMap[candidate];
    }

    return breadcrumbMap["/" + segments[0]] ?? path;
}

export default function Breadcrumbs({ breadcrumbMap }: BreadcrumbsProps) {
    const pathname = usePathname();
    const filteredPaths = pathname.split("/").filter(Boolean);
    const topPath = "/" + filteredPaths[0];
    const allCrumbs = filteredPaths.map((_, idx, arr) => {
        const fullPath = "/" + arr.slice(0, idx + 1).join("/");
        return {
            href: fullPath,
            label: getLabelFromMap(fullPath, breadcrumbMap),
        };
    });

    const visibleCrumbs = allCrumbs.filter((c, i, arr) => i === 0 || c.label !== arr[i - 1].label);

    return (
        <nav aria-label="breadcrumb" className="text-sm text-gray-600 mt-2">
            <ol className="flex flex-wrap items-center space-x-1">
                <li className="flex items-center text-gray-600">{breadcrumbMap[topPath]}</li>
                {visibleCrumbs.slice(1).map((crumb, idx) => {
                    const isLast = idx === visibleCrumbs.slice(1).length - 1;

                    return (
                        <li key={crumb.href} className="flex items-center">
                            <span className="mx-1">&gt;</span>
                            {isLast ? (
                                <span>{crumb.label}</span>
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
}
