import { ReactNode } from "react";

interface ShopBannerProps {
  breadcrumb?: ReactNode;
  title: string;
  description: string;
  productCount?: number;
  children?: ReactNode;
}

export default function ShopBanner({
  breadcrumb,
  title,
  description,
  productCount,
  children,
}: ShopBannerProps) {
  return (
    <section className="border-b border-outline-variant bg-surface-container px-4 py-8 sm:px-6 lg:py-10">
      <div className="mx-auto max-w-7xl">
        {breadcrumb}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div>
            <h1 className="font-display text-3xl leading-tight text-text sm:text-4xl">
              {title}
            </h1>

            <p className="mt-2 max-w-md text-sm leading-6 text-secondary">
              {description}
            </p>
          </div>

          {productCount !== undefined && (
            <p className="shrink-0 text-xs font-bold text-text" role="status">
              {productCount} {productCount === 1 ? "Product" : "Products"}
            </p>
          )}
        </div>

        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}