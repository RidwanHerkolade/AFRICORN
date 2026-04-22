import { notFound } from "next/navigation";
import { showroomItems } from "@/type/showroom";
import { collections } from "@/type/collection";
import { products } from "@/type/product";
import ShowroomDetailsHero from "@/Component/Showroom/showdetail/ShowroomDetailHero";
import ShowroomDetailsActions from "@/Component/Showroom/showdetail/ShowroomDetailsAction";
import ShowroomDetailsInfo from "@/Component/Showroom/showdetail/Showroomdetailinfo";
import ShowroomDetailsNotes from "@/Component/Showroom/showdetail/Showroomnote";
import Link from "next/link";
import Image from "next/image";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ShowroomDetailPage({ params }: Props) {
  const { slug } = await params;

  const look = showroomItems.find((item) => item.slug === slug);

  if (!look) return notFound();

  const relatedCollection = collections.find(
    (collection) => collection.slug === look.collectionSlug
  );

  const relatedProducts = products.filter((product) =>
    look.productSlugs?.includes(product.slug)
  );

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <ShowroomDetailsHero />
      <ShowroomDetailsInfo look={look} />
      <ShowroomDetailsActions look={look} />
      <ShowroomDetailsNotes look={look} />

      {relatedCollection && (
        <section className="mx-auto max-w-7xl px-6 pb-8 md:px-10">
          <div className="rounded-[1.8rem] border border-white/10 bg-[#0b0b0f] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/45">
              Related Collection
            </p>

            <Link
              href={relatedCollection.href}
              className="mt-4 block rounded-[1.5rem] border border-white/10 bg-white/5 p-5 transition hover:border-[#8750f7]/40"
            >
              <h2 className="font-serif text-2xl text-white">
                {relatedCollection.title}
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/65">
                {relatedCollection.description}
              </p>
            </Link>
          </div>
        </section>
      )}

      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#8750f7]">
              Related Products
            </p>
            <h2 className="mt-2 font-serif text-3xl text-white">
              Pieces from this look
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0b0b0f] p-3 transition hover:-translate-y-1 hover:border-[#8750f7]/40"
              >
                <div className="relative h-[360px] overflow-hidden rounded-[1.4rem]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="pt-4">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/65">
                      {product.category}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      ${product.price}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-white">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/65">
                    {product.descr}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}