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
            <div className="flex flex-col items-center gap-4 max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-semibold text-text-dark text-center leading-tight">
                Transform Your Career With <br />
                <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none gradient-text">
                  Hands-On Learning
                </span>
              </h1>
              <p className="text-lg md:text-xl font-medium text-text-dark text-center leading-relaxed">
                We believe the best way to learn tech is by building real
                projects, solving real problems, and working like professionals
                from day one.
              </p>
              <p className="text-base md:text-lg text-text-muted text-center leading-relaxed max-w-2xl">
                Our programs are designed to help beginners gain practical
                experience, industry knowledge, and job-ready skills.
              </p>
            </div>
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
