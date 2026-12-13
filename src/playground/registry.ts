export type RegistryItem = {
    label: string;
    description: string;
    /** the anthony-toolkits utils it's ported from */
    utils: string;
    /** set once the React version and its demo are in */
    ready?: boolean;
};

export type RegistryGroup = {
    category: string;
    items: RegistryItem[];
};

export const registry: RegistryGroup[] = [
    {
        category: "Animation",
        items: [
            { label: "Animate", description: "Animate.css effects triggered in view.", utils: "_animate · _inview · _splitText" },
            { label: "Count up", description: "Stats that count up on screen, prices that count to a new value.", utils: "_countUp · _inview" },
            { label: "Cursor bubble", description: "A dot that trails the mouse, grows over big type and shows labels.", utils: "_cursorBubble" },
            { label: "Page transition", description: "An animation as a link leaves the page and as the next one shows, safe with the back button.", utils: "_pageTransition" },
            { label: "Logo intro", description: "A loading ring turns into a ball that knocks in words and sweeps in the logo, then the cover slides up.", utils: "_logoIntro · _load · GSAP" },
            { label: "Preloader", description: "Covers the page until it and its images are loaded, your own look, with a progress var.", utils: "_preloader · _load" },
            { label: "Rolling digit", description: "Odometer digits for a stat on screen or a cart total.", utils: "_rollingDigit · _inview" },
            { label: "Theme scroller", description: "The page or header takes the theme of the section on screen.", utils: "_themeScroller" },
        ],
    },
    {
        category: "Text effects",
        items: [
            { label: "Blur reveal", description: "Words come in from blurred to sharp as a title scrolls into view.", utils: "_animate · _splitText" },
            { label: "Highlight", description: "A marker color grows behind a few words as they come into view.", utils: "_animate · _inview" },
            { label: "Hover marquee", description: "A link whose label turns into an endless row while hovered.", utils: "_horizontalLoop · GSAP" },
            { label: "Line reveal", description: "Title words slide up from behind each line's mask as they come into view.", utils: "_animate · _splitText" },
            { label: "Scramble text", description: "Letters flip through random characters, then settle into the text.", utils: "_scrambleText" },
            { label: "Split hover", description: "The word splits at the middle, the halves slide apart and a copy opens.", utils: "CSS only" },
            { label: "Text roll", description: "Link and button text that rolls up on hover, a copy coming in from below.", utils: "_textRoll" },
            { label: "Typing animation", description: "Types and erases lines, with styled parts and a steady cursor.", utils: "_typing" },
            { label: "Weight hover", description: "Letters near the mouse get bolder, a wave that follows the cursor.", utils: "_weightHover" },
            { label: "Weight pop", description: "On hover the letters pop bolder one after another, then settle back.", utils: "_weightPop" },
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
            { label: "Text roll", description: "Button text that rolls up on hover, a copy coming in from below.", utils: "_textRoll" },
        ],
    },
    {
        category: "Scrolling animation",
        items: [
            { label: "Background wash", description: "The next section's color rises from the bottom with a cloudy edge.", utils: "_parallaxScroller" },
            { label: "Canvas image sequence", description: "Scrub through image frames on a canvas as you scroll.", utils: "_canvasBanner · _parallaxScroller" },
            { label: "Card stack", description: "Sticky cards slide over each other, covered ones shrink and dim.", utils: "_parallaxScroller" },
            { label: "Horizontal scroll", description: "A pinned row moves sideways, layers inside move faster or slower.", utils: "_parallaxScroller" },
            { label: "Image expand", description: "A small banner grows to cover the screen, then a heading comes in.", utils: "_parallaxScroller" },
            { label: "Parallax background", description: "Backgrounds and floating elements that move slower than the page.", utils: "_parallaxBackground · _parallaxFloating" },
            { label: "Smooth scroll", description: "Lenis smooths the page scroll, scroll animations follow it.", utils: "_smoothScroll · _parallaxScroller" },
            { label: "Stacking columns", description: "A pinned row where each column stays while the next slides over it.", utils: "_parallaxScroller" },
            { label: "Text reveal", description: "Body text that turns from grey to dark word by word on scroll.", utils: "_parallaxScroller" },
            { label: "Text wave", description: "A pinned paragraph where each letter pops bold, then settles, on scroll.", utils: "_parallaxScroller" },
            { label: "Video intro", description: "Sticky video whose cover fades in, then titles step in on scroll.", utils: "_parallaxScroller · _hlsVideo" },
        ],
    },
    {
        category: "Three.js background",
        items: [
            { label: "Blobs", description: "Big soft colors with grain that glide to new colors.", utils: "_threeBlobs" },
            { label: "Glow", description: "One soft glow that follows the mouse, over film grain.", utils: "_threeGlow" },
            { label: "Particles", description: "Dots that drift and move away from the mouse.", utils: "_threeParticles" },
            { label: "Reveal", description: "The mouse paints a trail that shows the color photo, then it fades.", utils: "_threeReveal" },
            { label: "Dot grid", description: "A grid of dots that show in drifting patches, the mouse leaves a lit trail.", utils: "_threeDotGrid" },
            { label: "Grain text", description: "Words made of grains in every row, the mouse pushes them.", utils: "_threeText" },
        ],
    },
    {
        category: "Lottie",
        items: [
            { label: "Lottie basic", description: "Options, your own controls, an intro then a loop, emoji in text.", utils: "_lottie · lottie-web" },
            { label: "Lottie hover and click", description: "Emoji on hover, and click toggles: a like, a menu, video play and mute.", utils: "_lottie · lottie-web" },
            { label: "Lottie scroll", description: "The frames follow the scroll, pinned or as it passes.", utils: "_lottie · _parallaxScroller · lottie-web" },
        ],
    },
    {
        category: "Sliders",
        items: [
            { label: "Comic slider", description: "Goes through comic pages frame by frame, with a frame generator.", utils: "_comicSlider" },
            { label: "Deck slider", description: "A stack of tilted cards, the top one is thrown off and slides back in at the bottom.", utils: "_deckSlider" },
            { label: "Lightbox gallery", description: "Image links open full screen as a gallery, with thumbnails and swipe.", utils: "_lightboxGallery · _lightbox" },
            { label: "Loop slider", description: "An endless row that moves on scroll, drag or as a marquee.", utils: "_horizontalLoop · GSAP" },
            { label: "Peek slider", description: "A carousel of 1 to 3 cards, with the next one peeking at the edge.", utils: "_peekSlider · Swiper" },
            { label: "Scrollbar slider", description: "A free-scrolling card row with a bar to drag and arrows over the cards.", utils: "_scrollbarSlider" },
            { label: "Snap slider", description: "A card row on native scroll snap, no library.", utils: "_snapSlider" },
        ],
    },
    {
        category: "Media",
        items: [
            { label: "Lazyload", description: "Images, backgrounds and videos that load as they near the screen.", utils: "_lazyLoad" },
            { label: "Lightbox", description: "Opens any element on the page in a popup, modals stack. Image links open as a gallery.", utils: "_lightbox · _lightboxGallery" },
            { label: "Video player", description: "MP4 and HLS videos, with muted autoplay backgrounds.", utils: "_videoPlayer" },
            { label: "YouTube player", description: "YouTube embeds, with muted autoplay backgrounds.", utils: "_youtubePlayer" },
        ],
    },
    {
        category: "Layout",
        items: [
            { label: "Accordion", description: "Titles that open and close their content in place, for FAQs, also as chat bubbles.", utils: "_accordion" },
            { label: "Breakpoints", description: "The responsive breakpoints, shown live as you resize.", utils: "Tailwind @theme" },
            { label: "Dropdown", description: "Menus and mega menus on hover, click or keyboard, your own animation in CSS.", utils: "_dropdown · _event" },
            { label: "Fluid sizing", description: "Tailwind sizes that scale with their section width, using cqw.", utils: "fluid · cqw" },
            { label: "Group height", description: "Equalize heights across grouped elements.", utils: "_groupHeight" },
            { label: "Header", description: "Hides on scroll down, shows on scroll up, with a mobile menu that locks the page.", utils: "_header · _event" },
            { label: "Hover indicator", description: "A background or line that slides to the hovered or selected item.", utils: "_hoverIndicator" },
            { label: "Scroll progress", description: "How far down the page or an article you are, plus a back to top button.", utils: "_scrollProgress · _event" },
            { label: "Scrollspy", description: "Marks the link of the section on screen, for contents, tabs or dots.", utils: "_scrollSpy · _event" },
            { label: "Tabs", description: "Links that switch between content panels, nestable.", utils: "_tabs" },
            { label: "Tooltip", description: "A small label on hover or focus, or a quick message instead of alert().", utils: "_tooltip" },
        ],
    },
    {
        category: "Forms",
        items: [
            { label: "Date picker", description: "A calendar for one date, a check-in and check-out, or a date and time.", utils: "_datePicker · flatpickr" },
            { label: "Form validation", description: "Checks fields as people type, with events to show errors your own way.", utils: "_formValidation" },
            { label: "Range slider", description: "A styled range input with one thumb or two, still a native input.", utils: "_rangeSlider" },
            { label: "Search suggestion", description: "Suggestions below a search input as you type, with keyboard support.", utils: "_autocomplete" },
            { label: "Select box", description: "A styled dropdown for a native select, with search and keyboard support.", utils: "_selectBox" },
        ],
    },
    {
        category: "Utilities",
        items: [
            { label: "Countdown timer", description: "Countdown to a date and time.", utils: "_countdownTimer · _rollingDigit" },
            { label: "Favicon animation", description: "The tab icon plays an image sequence, drawn from an SVG or from files.", utils: "_faviconAnimation" },
            { label: "Google Map", description: "Markers, popups and a custom theme, with a location list that flies to each place.", utils: "_googleMap" },
            { label: "QR code", description: "QR codes for links or Wi-Fi, saved as PNG or SVG.", utils: "_qrCode" },
            { label: "Share", description: "Share links, a copy link button and the phone share sheet.", utils: "_share" },
            { label: "Toast", description: "Short notices in a corner, with undo, loading to done, and swipe to close.", utils: "_toast" },
        ],
    },
    {
        category: "Helpers",
        items: [
            { label: "Auto scroll", description: "Smooth scroll to an element, below the sticky header.", utils: "_autoScroll" },
            { label: "Device", description: "The OS, browser and mobile from the user agent, plus touch and hover.", utils: "_device" },
            { label: "Emitter", description: "Base class that gives your own utils events, on() and off().", utils: "_emitter" },
            { label: "Enquire", description: "Run code once each time the window enters a breakpoint.", utils: "_enquire" },
            { label: "Events", description: "Shared resize, scroll and element-size listeners, plus custom events.", utils: "_event" },
            { label: "Filter", description: "Live search for a list, set up with data attributes.", utils: "_filter" },
            { label: "Inview", description: "Run a callback when an element scrolls into or out of view.", utils: "_inview" },
            { label: "Load", description: "Load a script, stylesheet or JSON once, with await.", utils: "_load" },
            { label: "URL vars", description: "Read and write ?query vars without a reload, so a page can be shared as it is.", utils: "_urlVars" },
        ],
    },
];
