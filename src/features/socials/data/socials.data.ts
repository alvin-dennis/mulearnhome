import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { SocialLinks } from "../types/socials.types";

export interface SocialLinksGroup {
  title: string;
  description: string;
  links: SocialLinks[];
}

const instagram = (handle: string, subtitle: string): SocialLinks => ({
  icon: FaInstagram,
  title: `@${handle}`,
  subtitle,
  href: `https://www.instagram.com/${handle}/`,
  action: "Follow",
  color: "bg-gradient-to-br from-brand-purple to-brand-purple",
});

export const socialLinks: SocialLinksGroup[] = [
  {
    title: "Official Channels",
    description: "Connect with us across all major social media platforms",
    links: [
      instagram("mulearn.official", "Official Instagram"),
      {
        icon: FaYoutube,
        title: "µLearn",
        subtitle: "YouTube Channel",
        href: "https://www.youtube.com/@mulearn",
        action: "Subscribe",
        color: "bg-destructive",
      },
      {
        icon: FaFacebook,
        title: "Facebook",
        subtitle: "facebook.com",
        href: "https://www.facebook.com/gtechmulearn",
        action: "Follow",
        color: "bg-brand-blue",
      },
      {
        icon: FaXTwitter,
        title: "X",
        subtitle: "@gtechmulearn",
        href: "https://x.com/gtechmulearn",
        action: "Follow",
        color: "bg-foreground text-background",
      },
      {
        icon: FaLinkedin,
        title: "LinkedIn",
        subtitle: "linkedin.com",
        href: "https://www.linkedin.com/company/mulearn",
        action: "Follow",
        color: "bg-brand-blue",
      },
      instagram("mu.careers", "Jobs and internships"),
      instagram("mu.campus", "Campus chapters"),
      instagram("mu.tech_", "Technology"),
      instagram("mu.designers", "Design"),
      instagram("mu__tv", "Videos"),
      instagram("muplay.gg", "Gaming"),
      instagram("mu.comics", "Comics"),
      instagram("mu.v_filmclub", "Film club"),
      instagram("mument.mulearn", "instagram.com"),
      {
        icon: FaWhatsapp,
        title: "µLearn Foundation",
        subtitle: "WhatsApp Channel",
        href: "https://www.whatsapp.com/channel/0029VaylbVgICVfsfN2SZc14",
        action: "Join on WhatsApp",
        color: "bg-chart-2 text-background",
      },
    ],
  },
  {
    title: "Build & Contribute",
    description: "Join our community developers and creators",
    links: [
      {
        icon: FaGithub,
        title: "GitHub",
        subtitle: "github.com",
        href: "https://github.com/gtech-mulearn",
        action: "View on GitHub",
        color: "bg-foreground text-background",
      },
    ],
  },
];
