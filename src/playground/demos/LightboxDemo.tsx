"use client";

import { useState } from "react";
import { Lightbox, LightboxClose } from "../../index.ts";

const _animations = ["zoom", "fade", "fadeUp", "none"] as const;

const _label = "border-b border-neutral-100 py-2.5 font-mono text-xs text-neutral-500";
const _button = "cursor-pointer rounded-lg border border-neutral-200 px-3 py-1.5 text-sm transition-colors duration-200 hover:bg-neutral-100";
const _primary = "cursor-pointer rounded-lg border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm text-white transition-colors duration-200 hover:bg-blue-700";
const _box = "max-w-xl rounded-2xl bg-white p-6 md:p-10";
const _title = "font-display text-2xl font-medium tracking-tight";
const _text = "mt-3 text-sm text-neutral-500";
const _actions = "mt-6 flex flex-wrap gap-2";

export function LightboxDemo() {
    const [_open, _setOpen] = useState("");
    const [_modal, _setModal] = useState(false);
    const [_animation, _setAnimation] = useState<(typeof _animations)[number]>("zoom");
    const [_event, _setEvent] = useState("–");

    // one state for all, so opening one closes the last
    const _props = (name: string) => ({
        open: _open === name,
        onClose: () => _setOpen(""),
        onAfterShow: () => _setEvent(`after show, ${name}`),
        onAfterClose: () => _setEvent(`after close, ${name}`),
    });

    return (
        <>
            <div className="space-y-3">
                <div className="rounded-xl bg-white px-4 pb-4">
                    <p className={_label}>last event: {_event}</p>
                    <div className="flex flex-wrap gap-1 pt-3">
                        <button type="button" className={_button} onClick={() => _setOpen("first")}>
                            Open a lightbox
                        </button>
                        <button type="button" className={_button} onClick={() => _setOpen("inside")}>
                            Long, X inside
                        </button>
                    </div>
                </div>

                <div className="rounded-xl bg-white px-4 pb-4">
                    <p className={_label}>animation</p>
                    <div className="flex flex-wrap gap-1 pt-3">
                        {_animations.map((animation) => (
                            <button
                                key={animation}
                                type="button"
                                className={_button}
                                onClick={() => {
                                    _setAnimation(animation);
                                    _setOpen("animation");
                                }}
                            >
                                {animation}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <Lightbox {..._props("first")} aria-label="Lightbox" className={_box}>
                <h4 className={_title}>Lightbox</h4>
                <p className={_text}>Close it with the X, Escape, the dark area or the button below.</p>
                <div className={_actions}>
                    <LightboxClose className={_primary}>Done</LightboxClose>
                    <button type="button" className={_button} onClick={() => _setOpen("second")}>
                        Replace it
                    </button>
                    <button type="button" className={_button} onClick={() => _setModal(true)}>
                        Open a modal on top
                    </button>
                </div>
            </Lightbox>

            <Lightbox {..._props("second")} aria-label="Second lightbox" className={_box}>
                <h4 className={_title}>The second one</h4>
                <p className={_text}>It took the place of the first. Closing it puts the focus back on the button you started from.</p>
                <div className={_actions}>
                    <LightboxClose className={_primary}>Done</LightboxClose>
                    <button type="button" className={_button} onClick={() => _setOpen("first")}>
                        Back to the first
                    </button>
                </div>
            </Lightbox>

            <Lightbox {..._props("inside")} close="inside" aria-label="Long content" className={_box}>
                <h4 className={`${_title} pr-8`}>Close button inside</h4>
                {Array.from({ length: 12 }, (_, i) => (
                    <p key={i} className={_text}>
                        The X sits on the content's corner and scrolls with it. Content taller than the screen starts at the top and scrolls, shorter content is centered.
                    </p>
                ))}
            </Lightbox>

            <Lightbox {..._props("animation")} animation={_animation} aria-label={`Animation, ${_animation}`} className={_box}>
                <h4 className={_title}>{_animation}</h4>
                <p className={_text}>Close it halfway in, it turns around from where it is.</p>
            </Lightbox>

            <Lightbox modal open={_modal} onClose={() => _setModal(false)} animation="fade" aria-label="Modal" className={_box}>
                <h4 className={_title}>Modal</h4>
                <p className={_text}>Only its buttons close it, not Escape or the dark area.</p>
                <div className={_actions}>
                    <LightboxClose className={_primary}>Close this one</LightboxClose>
                    <LightboxClose all className={_button}>
                        Close all
                    </LightboxClose>
                </div>
            </Lightbox>
        </>
    );
}
