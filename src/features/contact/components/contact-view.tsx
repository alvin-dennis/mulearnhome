"use client";

import { Mail, MapPin } from "lucide-react";
import { Suspense } from "react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { IconList, PageHero, Section, SectionHeading } from "@/components/sections";
import { clientEnv } from "@/config/env.client";
import { contactInfo } from "@/shared";
import { contactPage } from "../data/contact.data";
import { ContactForm } from "./contact-form";
import { ContactStats } from "./contact-stats";

export function ContactView() {
  const recaptchaKey: string | undefined = clientEnv.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  return (
    <div className="min-h-screen">
      <PageHero
        title={
          <>
            {contactPage.hero.title.line1}{" "}
            <span className="text-brand-blue">{contactPage.hero.title.line2}</span>
          </>
        }
        description={contactPage.hero.description}
        image={{
          src: "/assets/contact/contact-us.svg",
          alt: "Contact Us",
          width: 500,
          height: 500,
        }}
        imageClassName="max-w-sm lg:max-w-lg"
      />

      <ContactStats />

      <Section id="get-in-touch" className="scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-12 items-start">
          <SectionHeading
            align="left"
            title={contactPage.getInTouch.title}
            description={contactPage.getInTouch.description}
          />

          <div className="w-full lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <GoogleReCaptchaProvider
              reCaptchaKey={recaptchaKey ?? "NOT DEFINED"}
              scriptProps={{
                async: false,
                defer: false,
                appendTo: "head",
                nonce: undefined,
              }}
            >
              <Suspense fallback={<div>Loading form...</div>}>
                <ContactForm />
              </Suspense>
            </GoogleReCaptchaProvider>
          </div>

          <div>
            <SectionHeading
              as="h3"
              align="left"
              size="sm"
              title="Other Ways to Connect"
              className="mb-6"
            />
            <IconList
              items={[
                {
                  icon: Mail,
                  title: "Email",
                  description: contactInfo.email,
                  href: `mailto:${contactInfo.email}`,
                },
                { icon: MapPin, title: "Location", description: contactInfo.address },
              ]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
