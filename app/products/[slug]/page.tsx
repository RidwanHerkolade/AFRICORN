import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/type/product";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) return notFound();

  const relatedProducts = products.filter(
    (item) => item.collection === product.collection && item.slug !== product.slug
  );

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-14 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div className="relative h-[520px] overflow-hidden rounded-[2rem] lg:h-[720px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
            {product.category}
          </p>

          <h1 className="font-serif text-4xl text-white md:text-6xl">
            {product.name}
          </h1>

          <p className="mt-5 text-lg leading-8 text-white/75">
            {product.description}
          </p>

          <div className="mt-8 space-y-3 text-white/70">
            <p><span className="text-white">Price:</span> ${product.price}</p>
            <p><span className="text-white">Fabric:</span> {product.fabric}</p>
            <p><span className="text-white">Color:</span> {product.color}</p>
            <p><span className="text-white">Collection:</span> {product.collection}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/showroom"
              className="rounded-full bg-[#8750f7] px-6 py-3 font-medium text-white transition hover:bg-[#7440e8]"
            >
              Try in Showroom
            </Link>

            <Link
              href="/products"
              className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-medium text-white/80 transition hover:text-white"
            >
              Back to products
            </Link>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mx-auto mt-16 max-w-7xl">
          <div className="mb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
              Related pieces
            </p>
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              More from this collection
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#0b0b0f] p-3 transition hover:-translate-y-1 hover:border-[#8750f7]/40"
              >
                <div className="relative h-[380px] overflow-hidden rounded-[1.4rem]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="pt-4">
                  <h3 className="text-2xl font-semibold text-white">{item.name}</h3>
                  <p className="mt-2 text-sm text-white/60">${item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}