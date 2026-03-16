"use client";

import FAQAccordion from "@/components/FAQAccordion";
import SectionWrapper, { SectionHeader } from "@/components/SectionWrapper";

export default function FAQPage() {
  return (
    <SectionWrapper id="faq" variant="light">
      <SectionHeader
        badge="FAQ"
        title="Frequently Asked Questions"
        description="Got questions? We've got answers. If you can't find what you're looking for, feel free to contact us."
        light
      />
      <FAQAccordion />
    </SectionWrapper>
  );
}
