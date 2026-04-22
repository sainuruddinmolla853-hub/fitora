"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

type Product = {
  id: number;
  name: string;
  image: string;
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

const products: Product[] = [
  {
    id: 1,
    name: "Red Satin Dress",
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
  },
  {
    id: 2,
    name: "Black Evening Gown",
    image: "https://images.unsplash.com/photo-1593032465171-8ff1b33c1f2c",
  },
  {
    id: 3,
    name: "Casual White Top",
    image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47",
  },
  {
    id: 4,
    name: "Denim Jacket",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
  },
];

export default function TryOnPage() {
  const [image, setImage] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);

  const selectedProductName = useMemo(
    () => selectedProduct?.name ?? "Selected Outfit",
    [selectedProduct]
  );

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/") || !ACCEPTED_IMAGE_TYPES.has(file.type)) {
      setUploadError("Invalid file type. Please upload JPG, PNG, WEBP, or GIF.");
      e.currentTarget.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setUploadError("File size exceeds 5MB. Please upload a smaller image.");
      e.currentTarget.value = "";
      return;
    }

    setUploadError(null);
    const nextObjectUrl = URL.createObjectURL(file);

    if (activeObjectUrlRef.current) {
      URL.revokeObjectURL(activeObjectUrlRef.current);
    }

    activeObjectUrlRef.current = nextObjectUrl;
    setImage(nextObjectUrl);
  };

  useEffect(() => {
    return () => {
      if (activeObjectUrlRef.current) {
        URL.revokeObjectURL(activeObjectUrlRef.current);
        activeObjectUrlRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      <div className="ambient-bg -z-10" />

      <nav className="sticky top-0 z-30 pt-4">
        <div className="section-shell h-20 flex items-center justify-between rounded-2xl border border-white/15 backdrop-blur-xl bg-black/35 px-6">
          <h1 className="text-lg sm:text-xl tracking-[0.22em] font-semibold">FITORA</h1>
          <div className="flex items-center gap-3 sm:gap-4 text-sm">
            <Link className="ghost-button px-4 py-2" href="/">
              Home
            </Link>
            <button
              className="glass-button px-4 py-2"
              onClick={() => {
                const chooser = document.getElementById("photo-upload") as HTMLInputElement | null;
                chooser?.click();
              }}
            >
              Upload Photo
            </button>
          </div>
        </div>
      </nav>

      <div className="section-shell py-12 md:py-16">
        <div className="mb-12">
          <p className="eyebrow mb-4">Virtual Studio</p>
          <h1 className="display-title max-w-3xl">Your Virtual Mirror</h1>
          <p className="text-muted mt-4 max-w-2xl text-base sm:text-lg">
            Upload your photo, select your look, and preview a premium try-on journey in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="xl:col-span-4 glass-panel p-8 md:p-9"
          >
            <p className="eyebrow mb-2">Step 1</p>
            <h2 className="headline mb-3">Add Your Photo</h2>
            <p className="text-muted mb-6">Use a front-facing image for best visual quality.</p>

            <label className="glass-button inline-flex px-6 py-3 cursor-pointer">
              Choose Photo
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
            </label>

            <p className="text-xs text-muted mt-4">Image files only • Max 5MB</p>
            {uploadError && <p className="text-xs text-muted mt-2">{uploadError}</p>}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="xl:col-span-8 glass-panel p-7 sm:p-9"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="eyebrow">Step 2</p>
                <h2 className="headline">Choose an Outfit</h2>
              </div>
              <p className="text-sm text-muted">{products.length} curated looks</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="rounded-2xl overflow-hidden border border-white/15 bg-white/5"
                >
                  <div className="relative w-full h-52">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  <div className="p-4">
                    <h3 className="text-sm mb-3 tracking-wide">{product.name}</h3>

                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="w-full ghost-button py-2.5 text-sm"
                    >
                      Try On Me
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {image && selectedProduct && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-10 glass-panel p-7 sm:p-9"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="eyebrow">Step 3</p>
                <h2 className="headline">Result Preview</h2>
              </div>
              <p className="text-sm text-muted">Wearing {selectedProductName}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="text-center mb-3 text-muted">Before</p>
                <Image
                  src={image}
                  alt="Uploaded preview before try-on"
                  width={1200}
                  height={1600}
                  className="rounded-xl w-full h-auto"
                  unoptimized
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                className="rounded-2xl border border-white/15 bg-white/5 p-4"
              >
                <p className="text-center mb-3 text-muted">After (Wearing {selectedProductName})</p>
                <Image
                  src={image}
                  alt={`Preview wearing ${selectedProductName}`}
                  width={1200}
                  height={1600}
                  className="rounded-xl w-full h-auto opacity-85"
                  unoptimized
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}