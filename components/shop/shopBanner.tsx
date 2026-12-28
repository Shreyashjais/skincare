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
    <section className="border-b border-outline-variant bg-surface-container px-4 py-6 sm:px-6 lg:py-8">
      {breadcrumb}

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div>
          <h1 className="font-display text-3xl leading-tight sm:text-4xl text-text">{title}</h1>
          <p className="mt-2 max-w-md text-sm leading-6 text-secondary">{description}</p>
        </div>

       {
        productCount && <p className="shrink-0 text-xs font-bold" role="status">
          {productCount} {productCount === 1 ? "Product" : "Products"}
        </p>
       } 
      </div>

      {children && <div className="-mx-1 mt-4">{children}</div>}
    </section>
  );
}
