import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/type/collection";
import { products } from "@/type/product";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;

  const collection = collections.find((item) => item.slug === slug);

  if (!collection) return notFound();

  const relatedProducts = products.filter(
    (product) => product.collection === collection.slug
  );

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="relative h-[460px] overflow-hidden md:h-[620px]">
        <Image
          src={collection.image}
          alt={collection.title}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/15" />

        <div className="relative mx-auto flex h-full max-w-7xl items-end px-4 pb-12 md:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#c9afff]">
              Collection
            </p>
            <h1 className="font-serif text-4xl md:text-6xl">
              {collection.title}
            </h1>
            <p className="mt-5 text-base leading-7 text-white/75 md:text-lg">
              {collection.description}
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#8750f7]">
              Pieces in this edit
            </p>
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Related products
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group relative block overflow-hidden rounded-[2rem] border border-[#8750f7]/20 bg-[#08080b] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#8750f7]/45"
              >
                <div className="relative h-[430px] overflow-hidden rounded-[1.6rem] bg-black">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute right-4 top-4 rounded-full bg-black/60 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
                    ${product.price}
                  </div>

                  <div className="absolute inset-x-4 bottom-4 rounded-[1.6rem] border border-white/10 bg-[linear-gradient(135deg,rgba(149,100,255,0.95),rgba(110,62,232,0.95))] px-5 py-5 text-white shadow-[0_24px_60px_rgba(135,80,247,0.35)] transition duration-500 group-hover:-translate-y-2">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="rounded-full bg-white/12 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/85">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="text-[1.85rem] font-semibold leading-none tracking-tight md:text-[2rem]">
                      {product.name}
                    </h3>

                    <p className="mt-3 max-w-[260px] text-sm leading-6 text-white/85">
                      {product.descr}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}