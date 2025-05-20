import Image from "next/image";

const galleryImages = [
  "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1519741494307-30ab21417c53?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728ad1771?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=400&q=80",
];

export default function InstagramGallery() {
  return (
    <section className="border-t border-[#eee] pb-12 pt-10">
      <div className="mb-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#496379]">
          @WeShopLife
        </p>
        <h2 className="mt-2 text-xl font-black uppercase tracking-wide text-[#1a1a1a] sm:text-2xl">
          Shop the Look
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-1 sm:grid-cols-6 sm:gap-2">
        {galleryImages.map((src, index) => (
          <div
            key={index}
            className="group relative aspect-square overflow-hidden bg-[#f5f5f5]"
          >
            <Image
              src={src}
              alt={`Style inspiration ${index + 1}`}
              fill
              sizes="(max-width: 640px) 33vw, 16vw"
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
          </div>
        ))}
      </div>
    </section>
  );
}
