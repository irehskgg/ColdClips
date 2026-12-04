# Coldclips Call Catalyst

# COLDCLIPS — Complete Website Development Prompt

Build a premium, high-converting landing page for COLDCLIPS using the attached website screenshots as the primary visual reference.

**The most important instruction: Recreate the reference website as closely as possible. Do not invent a completely different design.**

Study the screenshots carefully and match their layout, typography, font weights, spacing, alignment, colours, video player, buttons and client cards.

## 1. Overall Design

Recreate the visual style of the reference website.

- Clean white background.
- Bright blue accents matching the reference.
- Black typography.
- Minimal, spacious layout.
- Subtle shadows around the video player and client cards.
- Blue buttons with white text.
- Professional, clean and conversion-focused appearance.

### Typography

Use the same typography style as the reference screenshots.

Study the screenshots and identify the closest matching font family. Use that font consistently throughout the website.

The reference uses:
- Heavy, bold sans-serif headlines.
- Clean, readable sans-serif body text.
- Strong font weights for headings.
- Blue-highlighted words within headlines.

Do not introduce decorative serif fonts, unusual font pairings or generic AI-generated typography choices. Match the reference as closely as possible.

## 2. Exact Website Layout

Follow this exact section order:

1. Hero section.
2. Main sales video.
3. Book a Call button.
4. Client showcase.
5. Final Book a Call button.
6. Minimal copyright section.

Do not add any other sections.

## 3. Hero Section

Create a centred hero section similar to the first reference screenshot.

Include:
- A small blue introductory line above the headline.
- A large, bold headline explaining the COLDCLIPS offer.
- Highlight important words in blue.
- A short supporting description underneath.

Keep the headline and supporting text centred with similar line lengths and spacing to the reference.

Do not invent guarantees, revenue promises or performance claims.

## 4. Main Sales Video — Mux + Video.js Integration

This is the most important part of the website.

My sales video has already been successfully uploaded to Mux.

Use the following Mux Playback ID:

**[h7hxLVAFcpufNU5X008xcsrIsfneEMsnWrPzcxJbbrp8]**

Use this actual uploaded video. Do not create a placeholder video or use a different video source.

### Technical requirements

- Use the open-source Video.js player for web.
- Integrate the video through Mux HLS playback.
- Use this streaming URL format:

`https://stream.mux.com/PLAYBACK_ID.m3u8`

- Replace PLAYBACK_ID with the actual Playback ID provided above.
- Playback policy is Public.
- Do not use YouTube or any YouTube embeds.
- Do not upload the video again.
- Do not use a normal HTML video player as a replacement for Video.js.

### Player appearance

Make the player visually similar to the reference screenshot:

- Responsive 16:9 aspect ratio.
- Clean white surroundings.
- Subtle shadow.
- Custom blue playback controls.
- Professional play/pause button.
- Working volume control.
- Working progress bar and seeking.
- Fullscreen support.
- Responsive desktop and mobile layout.
- Custom poster/thumbnail image.

Do not autoplay with sound.

The video should be hosted on Mux and streamed directly through the Video.js player on the COLDCLIPS website.

Keep the Playback ID configurable in one location so I can replace the video later without rebuilding the player.

Do not expose Mux secret keys or private API credentials in frontend code.

## 5. Book a Call Button

Immediately underneath the video player, add a prominent blue button.

Button text:

**Book a Call**

Link:

https://cal.com/coldclips/discovery-call

The button must work and open my existing Cal.com booking page.

Match the button's dimensions, colour, typography and spacing to the reference screenshot.

## 6. Client Showcase

Create a section similar to the client showcase in the reference screenshots.

Section heading:

**Businesses We've Worked With**

Use exactly TWO client profiles. I have uploaded two photographs that must be used.

### Client 1

- Image filename: `recently.jpg`
- Client name: GS Trades
- Use this image for GS Trades.
- Do not display any revenue figures, monthly numbers or performance metrics.

### Client 2

- Image filename: `always keep going.jpg`
- Client name: Jack Andrews
- Use this image for Jack Andrews.
- Do not display any revenue figures, monthly numbers or performance metrics.

### Client card design

- Use the actual uploaded photographs.
- Keep images properly cropped without distorting them.
- Display the client's name underneath the photograph.
- Use clean white cards with subtle blue borders and shadows.
- Match the dimensions, spacing and overall appearance of the reference cards.
- Keep the two cards visually balanced and centred.

Do not add any other client profiles, stock photographs, placeholder people, invented testimonials or fake results.

Do not create a third card saying "Your Photo Next", "Your Chance" or anything similar.

Only use these two clients.

## 7. Final CTA

After the client showcase, add another prominent blue button.

Button text:

**Book a Call**

Link:

https://cal.com/coldclips/discovery-call

Keep the CTA centred and visually consistent with the first button.

## 8. Copyright

At the bottom, include a minimal copyright line:

© COLDCLIPS Private Limited. All Rights Reserved.

Keep it subtle and similar to the reference.

Do not add unnecessary legal disclaimers or lengthy footer content.

## 9. Important Restrictions

Do not add:

- Navigation header.
- Navigation menu.
- Traditional footer layout.
- Application form.
- Questionnaire.
- Pricing section.
- FAQ section.
- Additional testimonials.
- Extra client cards.
- Portfolio section.
- Unnecessary content sections.
- YouTube embeds.
- Invented client results or statistics.

The only conversion action should be **Book a Call**, linking directly to Cal.com.

## 10. Technical Requirements

- Make a new project for Cold Clips and build it in that separate project.
- Implement Video.js correctly with Mux HLS playback.
- Use the actual Mux Playback ID supplied above.
- Keep the Playback ID configurable.
- Ensure the video works on desktop and mobile.
- Make both booking buttons functional.
- Use the two uploaded client images with their correct names.
- Optimize image loading and video playback.
- Ensure responsive layouts across different screen sizes.
- Do not expose private credentials.
- Test the actual video playback before considering the implementation complete.

## Final Direction

The attached screenshots are the primary design reference.

I want the finished COLDCLIPS website to look extremely close to the reference landing page, with our own branding, our own Mux-hosted sales video and our two actual client photographs.

Prioritize visual accuracy over adding extra features.

Do not redesign the layout unnecessarily. Do not add sections that were not requested.

Build the complete working website, not just a visual mockup.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f78ea93d-1faa-43ac-9a05-d94c02d434e8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
