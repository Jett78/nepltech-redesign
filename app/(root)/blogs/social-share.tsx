"use client";
import Image from "next/image";
import React from "react";

const SocialShare = ({ slug, title }: { slug: string; title: string }) => {
  const shareUrl = `${process.env.NEXT_PUBLIC_SERVER_URL}/product/${slug}`;
  const encodedTitle = encodeURIComponent(title);
  const encodedURL = encodeURIComponent(shareUrl);

  const socialLinks = {
    FACEBOOK: `https://www.facebook.com/sharer/sharer.php?u=${encodedURL}&quote=${encodedTitle}`,
    TWITTER: `https://twitter.com/intent/tweet?url=${encodedURL}&text=${encodedTitle}`,
    WHATSAPP: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedURL}`,
  };

  const openSocialShare = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="flex items-center gap-2 ">
      <div className="flex gap-2">
        <button
          name="social-icon"
          onClick={() => openSocialShare(socialLinks.FACEBOOK)}
          aria-label="Share on Facebook"
        >
          <Image
            src="/icons/communication.png"
            width={24}
            height={24}
            alt="Facebook"
            className="w-6 h-6 hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
        </button>

        <button
          name="social-icon"
          onClick={() => openSocialShare(socialLinks.TWITTER)}
          aria-label="Share on Twitter"
        >
          <Image
            src="/icons/twitter.png"
            width={24}
            height={24}
            alt="Twitter"
            className="w-6 h-6 hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
        </button>

        <button
          name="social-icon"
          onClick={() => openSocialShare(socialLinks.WHATSAPP)}
          aria-label="Share on WhatsApp"
        >
          <Image
            src="/icons/social.png"
            width={24}
            height={24}
            alt="WhatsApp"
            className="w-6 h-6 hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
        </button>
      </div>
    </main>
  );
};

export default SocialShare;
