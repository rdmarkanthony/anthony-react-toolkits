import type { ComponentType } from "react";
import { AccordionDemo } from "./demos/AccordionDemo.tsx";
import { BreakpointDemo } from "./demos/BreakpointDemo.tsx";
import { DropdownDemo } from "./demos/DropdownDemo.tsx";
import { EventDemo } from "./demos/EventDemo.tsx";
import { FilterDemo } from "./demos/FilterDemo.tsx";
import { InviewDemo } from "./demos/InviewDemo.tsx";
import { LightboxDemo } from "./demos/LightboxDemo.tsx";
import { MediaQueryDemo } from "./demos/MediaQueryDemo.tsx";
import { TabsDemo } from "./demos/TabsDemo.tsx";
import { _snippets } from "./_snippets.ts";

export type RegistryItem = {
    label: string;
    description: string;
    // the anthony-toolkits utils to port from and the hooks it uses; once ready, its names in this repo
    utils: string;
    // set once the React version and its demo are in
    ready?: boolean;
    demo?: ComponentType;
    snippet?: string;
    // nice to have, heavy or niche: after the port-first ones
    later?: boolean;
};

export type RegistryGroup = {
    category: string;
    items: RegistryItem[];
};

export const _registry: RegistryGroup[] = [
    {
        category: "Hooks",
        items: [
            { label: "useInview", description: "Know when an element scrolls into or out of view.", utils: "useInview", ready: true, demo: InviewDemo, snippet: _snippets.useInview },
            { label: "useMediaQuery", description: "Match a breakpoint, touch or hover, updated as the window changes.", utils: "useMediaQuery", ready: true, demo: MediaQueryDemo, snippet: _snippets.useMediaQuery },
            { label: "useBreakpoint", description: "Which min-width breakpoint the window is in, updated as it resizes.", utils: "useBreakpoint", ready: true, demo: BreakpointDemo, snippet: _snippets.useBreakpoint },
            {
                label: "useResize · useScroll · useObserveResize",
                description: "Shared resize, scroll and element-size listeners.",
                utils: "_event",
                ready: true,
                demo: EventDemo,
                snippet: _snippets.event,
            },
            { label: "Filter", description: "Live search for a list, a plain function in lib.", utils: "_filter", ready: true, demo: FilterDemo, snippet: _snippets.filter },
        ],
    },
    {
        category: "Layout",
        items: [
            { label: "Accordion", description: "Titles that open and close their content in place, for FAQs, nestable.", utils: "Accordion", ready: true, demo: AccordionDemo, snippet: _snippets.accordion },
            { label: "Dropdown", description: "Menus and mega menus on hover, click or keyboard, your own animation in CSS.", utils: "Dropdown", ready: true, demo: DropdownDemo, snippet: _snippets.dropdown },
            { label: "Header", description: "Hides on scroll down, shows on scroll up, with a mobile menu that locks the page.", utils: "_header · useScroll · useObserveResize · useMediaQuery" },
            { label: "Hover indicator", description: "A background or line that slides to the hovered or selected item.", utils: "_hoverIndicator · useObserveResize" },
            { label: "Scroll progress", description: "How far down the page or an article you are, plus a back to top button.", utils: "_scrollProgress · useScroll · useResize" },
            { label: "Scrollspy", description: "Marks the link of the section on screen, for contents, tabs or dots.", utils: "_scrollSpy · useScroll · useResize" },
            { label: "Tabs", description: "Buttons that switch between content panels, nestable.", utils: "Tabs", ready: true, demo: TabsDemo, snippet: _snippets.tabs },
            { label: "Tooltip", description: "A small label on hover or focus, or a quick message instead of alert().", utils: "_tooltip · useResize" },
        ],
    },
    {
        category: "Sliders",
        items: [
            { label: "Deck slider", description: "A stack of tilted cards, the top one is thrown off and slides back in at the bottom.", utils: "_deckSlider" },
            { label: "Lightbox gallery", description: "Image links open full screen as a gallery, with thumbnails and swipe.", utils: "_lightboxGallery · Lightbox" },
            { label: "Peek slider", description: "A carousel of 1 to 3 cards, with the next one peeking at the edge.", utils: "_peekSlider · Swiper" },
            { label: "Scrollbar slider", description: "A free-scrolling card row with a bar to drag and arrows over the cards.", utils: "_scrollbarSlider · useObserveResize" },
            { label: "Snap slider", description: "A card row on native scroll snap, no library.", utils: "_snapSlider · useObserveResize" },
            { label: "Comic slider", description: "Goes through comic pages frame by frame, with a frame generator.", utils: "_comicSlider · useObserveResize", later: true },
            { label: "Loop slider", description: "An endless row that moves on scroll, drag or as a marquee.", utils: "_horizontalLoop · GSAP · useScroll · useObserveResize", later: true },
        ],
    },
    {
        category: "Media",
        items: [
            { label: "Lightbox", description: "Opens any content in a popup over the page, one replaces another, modals stack.", utils: "Lightbox", ready: true, demo: LightboxDemo, snippet: _snippets.lightbox },
            { label: "Video player", description: "MP4 and HLS videos, with muted autoplay backgrounds, pauses the other players.", utils: "_videoPlayer · _media · useResize" },
            { label: "YouTube player", description: "YouTube embeds, with muted autoplay backgrounds, pauses the other players.", utils: "_youtubePlayer · _media · useResize" },
        ],
    },
    {
        category: "Animation",
        items: [
            { label: "Animate", description: "Animate.css effects triggered in view.", utils: "_animate · useInview · _splitText" },
            { label: "Count up", description: "Stats that count up on screen, prices that count to a new value.", utils: "_countUp · useInview" },
            { label: "Rolling digit", description: "Odometer digits for a stat on screen or a cart total.", utils: "_rollingDigit · useInview · useResize" },
            { label: "Theme scroller", description: "The page or header takes the theme of the section on screen.", utils: "_themeScroller · useScroll · useResize · useObserveResize" },
            { label: "Cursor bubble", description: "A dot that trails the mouse, grows over big type and shows labels.", utils: "_cursorBubble", later: true },
        ],
    },
    {
        category: "Scrolling animation",
        items: [
            {
                label: "Parallax scroller",
                description: "Scroll-driven sections: background wash, card stack, horizontal scroll, image expand, stacking columns, text reveal and text wave.",
                utils: "_parallax · useScroll · useResize · useObserveResize",
            },
            { label: "Parallax background", description: "Backgrounds and floating elements that move slower than the page.", utils: "_parallax · useScroll · useResize · useObserveResize" },
            { label: "Smooth scroll", description: "Lenis smooths the page scroll, scroll animations follow it.", utils: "_smoothScroll · _parallax", later: true },
            { label: "Canvas image sequence", description: "Scrub through image frames on a canvas as you scroll.", utils: "_canvasBanner · _parallax · useObserveResize", later: true },
            { label: "Video intro", description: "Sticky video whose cover fades in, then titles step in on scroll.", utils: "_parallax · _hlsVideo", later: true },
        ],
    },
    {
        category: "Button effects",
        items: [
            { label: "Hold to confirm", description: "Press and hold to delete or send, let go early and nothing happens.", utils: "_holdButton" },
            { label: "Hover fill", description: "A color fills in from the side the mouse comes in, and leaves the way it goes.", utils: "_hoverFill" },
            { label: "Magnetic", description: "Buttons and links that lean toward the mouse as it comes near.", utils: "_magnetic" },
            { label: "Ripple", description: "A ring spreads out from where the button is pressed.", utils: "_ripple" },
            { label: "State button", description: "Loading, done and error labels, the width eases to fit each one.", utils: "_stateButton" },
        ],
    },
    {
        category: "Text effects",
        items: [
            { label: "Highlight", description: "A marker color grows behind a few words as they come into view.", utils: "_animate · useInview" },
            { label: "Blur reveal", description: "Words come in from blurred to sharp as a title scrolls into view.", utils: "_animate · _splitText", later: true },
            { label: "Hover marquee", description: "A link whose label turns into an endless row while hovered.", utils: "_horizontalLoop · GSAP", later: true },
            { label: "Line reveal", description: "Title words slide up from behind each line's mask as they come into view.", utils: "_animate · _splitText", later: true },
            { label: "Scramble text", description: "Letters flip through random characters, then settle into the text.", utils: "_scrambleText", later: true },
            { label: "Split hover", description: "The word splits at the middle, the halves slide apart and a copy opens.", utils: "CSS only", later: true },
            { label: "Text roll", description: "Link and button text that rolls up on hover, a copy coming in from below.", utils: "_textRoll", later: true },
            { label: "Typing animation", description: "Types and erases lines, with styled parts and a steady cursor.", utils: "_typing", later: true },
            { label: "Weight hover", description: "Letters near the mouse get bolder, a wave that follows the cursor.", utils: "_weightHover · useScroll · useObserveResize", later: true },
            { label: "Weight pop", description: "On hover the letters pop bolder one after another, then settle back.", utils: "_weightPop", later: true },
        ],
    },
    {
        category: "Forms",
        items: [
            { label: "Date picker", description: "A calendar for one date, a check-in and check-out, or a date and time.", utils: "_datePicker · flatpickr" },
            { label: "Range slider", description: "A styled range input with one thumb or two, still a native input.", utils: "_rangeSlider" },
            { label: "Search suggestion", description: "Suggestions below a search input as you type, with keyboard support.", utils: "_autocomplete" },
            { label: "Select box", description: "A styled dropdown for a native select, with search and keyboard support.", utils: "_selectBox" },
            { label: "Form validation", description: "Checks fields as people type, with events to show errors your own way.", utils: "_formValidation", later: true },
        ],
    },
    {
        category: "Utilities",
        items: [
            { label: "Countdown timer", description: "Countdown to a date and time.", utils: "_countdownTimer · _rollingDigit" },
            { label: "Share", description: "Share links, a copy link button and the phone share sheet.", utils: "_share" },
            { label: "Toast", description: "Short notices in a corner, with undo, loading to done, and swipe to close.", utils: "_toast" },
            { label: "Google Map", description: "Markers, popups and a custom theme, with a location list that flies to each place.", utils: "_googleMap", later: true },
            { label: "QR code", description: "QR codes for links or Wi-Fi, saved as PNG or SVG.", utils: "_qrCode", later: true },
        ],
    },
    {
        category: "Three.js and Lottie",
        items: [
            {
                label: "Three background",
                description: "One canvas with an effect prop: blobs, glow, particles, reveal, dot grid or grain text, lazy loaded.",
                utils: "_threeBackground · _threeBlobs · _threeGlow · _threeParticles · _threeReveal · _threeDotGrid · _threeText · useInview · useScroll · useObserveResize",
                later: true,
            },
            {
                label: "Lottie",
                description: "Plays on load, hover, click or scroll, with your own controls.",
                utils: "_lottie · lottie-web",
                later: true,
            },
        ],
    },
];
