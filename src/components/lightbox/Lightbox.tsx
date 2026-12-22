"use client";

// opens its children in a popup over the page, on the native dialog
// usage: <Lightbox open={open} onClose={() => setOpen(false)} aria-label="Plans" className="max-w-3xl rounded-2xl bg-white p-12">…<LightboxClose>Done</LightboxClose></Lightbox>
// opening one closes the others, so keep them side by side; a modal opens on top, without the X and Escape, so it needs a LightboxClose
// css: styles/theme.css locks the page scroll while one is open
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentPropsWithoutRef, type MouseEvent } from "react";
import { useLatest } from "../../hooks/useLatest.ts";
import { _cx } from "../../lib/_cx.ts";

type LightboxAnimation = "zoom" | "fade" | "fadeUp" | "none";

type LightboxProps = Omit<ComponentPropsWithoutRef<"dialog">, "open" | "onClose" | "onCancel"> & {
    open?: boolean;
    /** the X, Escape, the cover or a LightboxClose was used, set open to false here */
    onClose?: () => void;
    modal?: boolean;
    /** where the X goes: the page's corner or the content's */
    close?: "page" | "inside";
    animation?: LightboxAnimation;
    /** false keeps it open when the dark area is clicked */
    coverClose?: boolean;
    closeLabel?: string;
    coverClassName?: string;
    onAfterShow?: () => void;
    onAfterClose?: () => void;
};

type LightboxCloseProps = ComponentPropsWithoutRef<"button"> & {
    /** closes every open lightbox */
    all?: boolean;
};

type LightboxItem = {
    dialog: HTMLDialogElement;
    trigger: HTMLElement | null;
    close: () => void;
};

const _LightboxContext = createContext<((all: boolean) => void) | null>(null);

// the open ones, the top one is last
let _list: LightboxItem[] = [];

const _fade: Keyframe = { opacity: 0 };
const _shown: Keyframe = { opacity: 1, transform: "none" };
const _hidden: Record<LightboxAnimation, Keyframe | null> = {
    zoom: { opacity: 0, transform: "scale(0.8)" },
    fade: _fade,
    fadeUp: { opacity: 0, transform: "translate3d(0, 100%, 0)" },
    none: null,
};

// turns around from where it is
const _move = (element: HTMLElement, hidden: Keyframe, show: boolean) => {
    const _running = element.getAnimations().filter((animation) => animation.id === "lightbox");
    const { opacity, transform } = getComputedStyle(element);
    const _from = _running.length ? { opacity, transform } : show ? hidden : _shown;
    _running.forEach((animation) => animation.cancel());

    return element.animate([_from, show ? _shown : hidden], {
        id: "lightbox",
        duration: 500,
        easing: hidden === _fade ? "ease" : "cubic-bezier(0.5, 0, 0, 1.25)",
        fill: show ? "none" : "forwards",
    });
};

export function Lightbox({ open = false, modal = false, close = "page", animation = "zoom", coverClose = true, closeLabel = "Close", className, coverClassName, onClose, onAfterShow, onAfterClose, children, ...props }: LightboxProps) {
    const [_mounted, _setMounted] = useState(open);
    const _dialog = useRef<HTMLDialogElement>(null);
    const _cover = useRef<HTMLDivElement>(null);
    const _content = useRef<HTMLDivElement>(null);
    const _pageButton = useRef<HTMLButtonElement>(null);
    const _item = useRef<LightboxItem | null>(null);
    const _isOpen = useRef(false);
    const _pressed = useRef(false);
    const _options = useLatest({ modal, animation, onClose, onAfterShow, onAfterClose });

    // stays mounted until the closing animation ends
    if (open && !_mounted) _setMounted(true);

    const _close = useCallback(
        (all = false) => {
            if (all) return _list.forEach((item) => item.close());
            if (_isOpen.current) _options.current.onClose?.();
        },
        [_options]
    );

    const _remove = useCallback(() => {
        const _last = _item.current;
        if (!_last) return;

        _item.current = null;
        _list = _list.filter((item) => item !== _last);
        // the ones opened from inside it give the focus back to its trigger instead
        _list.forEach((item) => {
            if (_last.dialog.contains(item.trigger)) item.trigger = _last.trigger;
        });

        _last.dialog.close();
        _last.trigger?.focus({ preventScroll: true });
    }, []);

    useEffect(() => {
        const _element = _dialog.current;
        if (!_element) return;

        const _animate = (done: () => void) => {
            const _from = _hidden[_options.current.animation];
            if (!_from || !_content.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();

            [_cover.current, _pageButton.current].forEach((element) => element && _move(element, _fade, open));
            _move(_content.current, _from, open).onfinish = done;
        };

        if (!open) {
            _animate(() => {
                _remove();
                _setMounted(false);
                _options.current.onAfterClose?.();
            });
            return;
        }

        const { modal } = _options.current;
        _isOpen.current = true;
        _item.current ??= { dialog: _element, trigger: document.activeElement as HTMLElement | null, close: _close };

        const _others = _list.filter((item) => item !== _item.current);
        if (!modal) _others.forEach((item) => item.close());

        // reopened while closing under another one, goes back on top
        if (_element.open && _list.at(-1) !== _item.current) _element.close();
        if (!_element.open) _element.showModal();
        _list = [..._others, _item.current];

        _animate(() => _options.current.onAfterShow?.());

        // cleanups run before every new effect, so one that opens next doesn't see this as open
        return () => {
            _isOpen.current = false;
        };
    }, [open, _options, _close, _remove]);

    useEffect(() => _remove, [_remove]);

    if (!_mounted) return null;

    // a drag that starts in the content and ends on the cover also clicks it
    const _clickCover = (e: MouseEvent) => {
        if (coverClose && !modal && _pressed.current && e.target === e.currentTarget) _close();
    };

    const _button = !modal && (
        <button
            ref={close === "page" ? _pageButton : undefined}
            className={_cx("absolute top-0 right-0 z-1 cursor-pointer p-4 transition-colors duration-200 hover:text-red-500", close === "page" ? "text-white xl:fixed" : "text-gray-950")}
            type="button"
            aria-label={closeLabel}
            onClick={() => _close()}
        >
            <svg className="size-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M19.207 6.207a1 1 0 0 0-1.414-1.414L12 10.586 6.207 4.793a1 1 0 0 0-1.414 1.414L10.586 12l-5.793 5.793a1 1 0 1 0 1.414 1.414L12 13.414l5.793 5.793a1 1 0 0 0 1.414-1.414L13.414 12l5.793-5.793z" />
            </svg>
        </button>
    );

    return (
        <dialog
            closedby={modal ? "none" : "closerequest"}
            {...props}
            ref={_dialog}
            data-lightbox=""
            className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-inherit outline-none backdrop:bg-transparent"
            onCancel={(e) => {
                // a file input's cancel bubbles
                if (e.target !== e.currentTarget) return;
                e.preventDefault();
                if (!modal) _close();
            }}
            onClose={(e) => {
                if (e.target === e.currentTarget && !e.currentTarget.open) _close();
            }}
        >
            <div ref={_cover} className={_cx("absolute inset-0", coverClassName ?? "bg-black/50")} />
            <div className="absolute inset-0 flex overflow-auto p-4 pt-16 outline-none xl:p-10 xl:pt-16" onPointerDown={(e) => (_pressed.current = e.target === e.currentTarget)} onClick={_clickCover}>
                {close === "page" && _button}
                <div ref={_content} className={_cx("relative m-auto min-w-0", className)}>
                    {close === "inside" && _button}
                    <_LightboxContext.Provider value={_close}>{children}</_LightboxContext.Provider>
                </div>
            </div>
        </dialog>
    );
}

/** closes the lightbox it's in */
export function LightboxClose({ all = false, onClick, ...props }: LightboxCloseProps) {
    const _close = useContext(_LightboxContext);

    return (
        <button
            type="button"
            {...props}
            onClick={(e) => {
                onClick?.(e);
                if (!e.defaultPrevented) _close?.(all);
            }}
        />
    );
}
