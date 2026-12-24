"use client";

import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { PostDate, T } from "@/components/T";
import { UNDER_CONSTRUCTION } from "@/lib/routes";
import type { Post } from "../types/post.types";

const SLIDE_MS = 7000;

export function HeroCarousel({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((active + 1) % posts.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, playing, posts.length]);

  return (
    <section className="relative">
      <div className="hero-art absolute inset-x-0 -top-28 max-md:h-[29rem] md:-top-16 md:-bottom-44">
        {posts.map((post, index) => (
          <Image
            key={post.slug}
            src={post.image}
            alt=""
            fill
            sizes="(max-width: 767px) 220vw, 100vw"
            preload={index === 0}
            className={`object-cover object-[78%_0%] 2xl:object-[78%_65%] transition-opacity duration-1000 ${index === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <div className="shell relative grid pt-24 pb-10 md:pt-28">
        {posts.map((post, index) => (
          <article
            key={post.slug}
            inert={index !== active}
            className={`flex flex-col [grid-area:1/1] 2xl:min-h-[33rem] transition-opacity duration-700 ${index === active ? "" : "opacity-0"}`}
          >
            <div className="max-w-xl max-md:mt-44 md:max-lg:max-w-[52%]">
              <h2 className="slash-title font-display text-3xl font-bold italic leading-[1.1] text-balance sm:text-4xl lg:text-5xl">
                <T {...post.title} />
              </h2>
              <p className="mt-7 max-w-[52ch] text-base text-bone/90 sm:text-lg">
                <T {...post.summary} />
              </p>
              <Link href={UNDER_CONSTRUCTION} className="btn btn-primary mt-7">
                <T es="Leer nota" en="Read story" />
              </Link>
            </div>
            <p className="slashed mt-auto justify-end pt-8 text-sm font-medium [text-shadow:0_1px_8px_#000]">
              <span>{post.author}</span>
              <PostDate iso={post.date} />
            </p>
          </article>
        ))}

        <div className="absolute bottom-8 left-4 flex items-center sm:left-6 lg:left-8">
          {posts.map((post, index) => (
            <button
              key={post.slug}
              type="button"
              aria-current={index === active}
              onClick={() => {
                setActive(index);
                setPlaying(false);
              }}
              className="group p-2 first:pl-0"
            >
              <span
                className={`block h-2 -skew-x-[24deg] transition-all ${index === active ? "w-10 bg-crimson" : "w-5 bg-white/50 group-hover:bg-white"}`}
              />
              <span className="sr-only">
                <T {...post.title} />
              </span>
            </button>
          ))}
          <button type="button" onClick={() => setPlaying(!playing)} className="p-2 hover:text-ember">
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            <span className="sr-only">
              {playing ? <T es="Pausar carrusel" en="Pause carousel" /> : <T es="Reanudar carrusel" en="Resume carousel" />}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
