import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { SITE_IMAGE_ALT } from "@/lib/seo";

/*
 * The share image for every page (WhatsApp, Instagram, LinkedIn, X…).
 * Matches the homepage hero: midnight background, the tagline in Source Serif
 * with "Story." in gold italic, and the slate line above it.
 * Project pages override it with their own cover image.
 */

export const alt = SITE_IMAGE_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MIDNIGHT = "#08090B";
const IVORY = "#F5F3EF";
const GOLD = "#FFC900";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export default async function Image() {
  const [serif, serifItalic, sans, mark] = await Promise.all([
    font("SourceSerif4-Display.ttf"),
    font("SourceSerif4-Display-Italic.ttf"),
    font("SchibstedGrotesk-Medium.ttf"),
    readFile(join(process.cwd(), "src/app/icon.png")),
  ]);
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  const label = {
    fontFamily: "Schibsted Grotesk",
    fontSize: 15,
    letterSpacing: "0.28em",
    textTransform: "uppercase" as const,
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 60px",
          color: IVORY,
          backgroundColor: MIDNIGHT,
          backgroundImage:
            "radial-gradient(70% 90% at 78% 18%, rgba(255,201,0,0.13), rgba(255,201,0,0) 60%), radial-gradient(60% 80% at 10% 110%, rgba(255,168,82,0.10), rgba(255,168,82,0) 60%)",
        }}
      >
        {/* Slate line */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingBottom: 22,
            borderBottom: "1px solid rgba(245,243,239,0.14)",
          }}
        >
          <span style={label}>Photography / Videography / Editing</span>
          <span style={{ ...label, color: "rgba(245,243,239,0.65)" }}>Ahmedabad — Pan-India</span>
        </div>

        {/* Tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 30 }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={markSrc} width={64} height={64} style={{ borderRadius: 64, marginRight: 22 }} />
            <span style={{ ...label, fontSize: 20, letterSpacing: "0.3em" }}>
              CURATEDBY<span style={{ color: GOLD }}>.D</span>
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Source Serif",
              fontSize: 132,
              lineHeight: 0.92,
              letterSpacing: "-0.04em",
            }}
          >
            <span>Every Frame</span>
            <span style={{ display: "flex" }}>
              Tells a&nbsp;
              <span style={{ fontStyle: "italic", color: GOLD }}>Story.</span>
            </span>
          </div>
        </div>

        {/* Footer line */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span style={{ fontFamily: "Source Serif", fontStyle: "italic", fontSize: 30, color: "rgba(245,243,239,0.8)" }}>
            Capturing moments, creating impact.
          </span>
          <span style={{ ...label, color: "rgba(245,243,239,0.65)" }}>Shot &amp; edited by Dhruv</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Source Serif", data: serif, style: "normal", weight: 400 },
        { name: "Source Serif", data: serifItalic, style: "italic", weight: 400 },
        { name: "Schibsted Grotesk", data: sans, style: "normal", weight: 500 },
      ],
    },
  );
}
