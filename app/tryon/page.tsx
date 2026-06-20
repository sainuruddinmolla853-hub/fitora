"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import AppNav from "@/components/layout/AppNav";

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
    <div className="relative isolate min-h-screen overflow-hidden bg-[#050505] text-[#f5f5f4]">
      <div className="ambient-bg -z-10" />

      <AppNav />

      <div className="section-shell py-12 md:py-16">
        <Link href="/wardrobe" className="inline-flex items-center gap-2 mb-8 text-sm text-white/70 hover:text-white transition">
          &larr; Back to Wardrobe
        </Link>
        <div className="mb-12">
          <p className="eyebrow mb-4">FITORA Style Flow</p>
          <h1 className="display-title max-w-3xl">Try-On Studio</h1>
          <p className="text-muted mt-4 max-w-2xl text-base sm:text-lg">
            Preview and style your wardrobe pieces as FITORA’s try-on system evolves. Your try-on studio is ready.
          </p>
          <p className="text-white/50 text-sm mt-2 max-w-2xl">
            Full visual try-on will connect here after wardrobe intelligence is stable.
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
                className="rounded-2xl border border-white/15 bg-white/5 p-4 flex flex-col items-center justify-center text-center h-full min-h-[300px]"
              >
                <p className="text-muted mb-4 font-medium">After (Wearing {selectedProductName})</p>
                <p className="text-white/50 text-sm max-w-[80%]">
                  Generated look will appear here once try-on inference is connected.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
