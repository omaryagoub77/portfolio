---
name: Omar Yagoub Portfolio
description: Dark editorial portfolio for frontend development and UI design
colors:
  canvas: "#100d12"
  surface: "#1c151b"
  field: "#21181f"
  text: "#fff7f3"
  muted: "#c2b1b0"
  divider: "#47363d"
  control-border: "#8e7279"
  orange: "#ff582a"
  orange-light: "#ffad89"
  on-orange: "#160e16"
rounded:
  pill: "9999px"
  panel: "22px"
  field: "14px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.on-orange}"
    rounded: "{rounded.pill}"
    height: "48px"
---

# Omar Yagoub Portfolio

## Overview

The portfolio pairs a dark plum canvas and orange accents with Omar’s portrait and full-color project screenshots. The homepage gives the work the most space. The blog and account screens use the same palette with a quieter hierarchy.

## Colors

Warm near-black and plum define surfaces, warm white carries main text, and pale pink-gray carries supporting copy. Filled orange actions use dark text. Lighter orange marks focus, links, and the secondary line in the hero.

## Typography

Syne provides geometric display headings and DM Sans provides body, metadata, and control text. Headings use sentence case, with a larger role in the hero and shorter labels for account tasks. Compact operational status uses the system monospace stack.

## Layout

The shared content width caps at 1250px. Responsive gutters and section spacing are shared tokens. The portfolio pairs copy with project previews on wider screens and stacks them at narrower widths. The blog shares the public header and article preview styles. Account pages place the form first on compact screens. The dashboard pairs its navigation with one active content panel.

## Elevation & Depth

Most surfaces are flat. The sticky header is clear at the top of the page. A translucent tint, light blur, and neutral shadow appear as the header lifts on scroll. Warm light rays originate slightly right of center, spread behind the hero copy and portrait, and fade at the bottom. They settle after a brief opening and respond to a mouse within the hero. Headings and selected content reveal once when they enter the viewport. Reduced motion shows a still hero, keeps content visible, and skips the header movement.

## Shapes

Pills unify buttons, tags, and compact navigation. Fields use a 14px radius and previews and floating panels use a 22px radius. A circular frame crops the portrait’s shoulders, and the image’s alpha channel lets the head extend above the frame along its natural silhouette.

## Components

The shared stylesheet defines the public header, buttons, project galleries, article previews, fields, status banners, and dashboard components. A single rounded indicator slides behind the current navigation item and resizes to match it. It moves horizontally on desktop and vertically in the compact menu. Keyboard focus has a separate ring. The Blog item follows Writing on the homepage and links to the full blog. Compact interactive targets generally reach 44px. Project previews pair the existing images with explicit destination labels. On wide screens, project copy enters from the left and its preview follows from the right. Stacked projects reveal each part as it comes into view. Section headings and selected groups ease into place once, with a shorter duration on compact screens. Reduced motion places the indicator directly and shows content in its settled state.
