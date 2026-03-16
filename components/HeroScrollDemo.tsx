"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden bg-dark-section">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-text-dark">
              Transform your career with <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none gradient-text">
                Hands-On Learning
              </span>
            </h1>
          </>
        }
      >
        <Image
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&h=720&fit=crop&q=80"
          alt="Students collaborating in tech classroom"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
