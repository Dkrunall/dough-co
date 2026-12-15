import ArchCard from "@/components/ui/ArchCard";
import { ArrowLink } from "@/components/ui/Links";
import { productPrice, type Product } from "@/lib/products";

export default function ProductCard({ product, index }: { product: Product; index?: number }) {
  const href = `/shop/${product.slug}`;

  return (
    <ArchCard href={href} image={product.image} title={product.name} index={index}>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 md:mt-4">
        <span className="whitespace-nowrap text-[11px] tracking-[0.12em] text-foreground/75 md:text-xs md:tracking-[0.15em]">{productPrice(product)}</span>
        <ArrowLink href={href}>Shop</ArrowLink>
      </div>
    </ArchCard>
  );
}
