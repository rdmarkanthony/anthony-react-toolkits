"use client";

// titles that open and close their content in place, one open at a time by default
// usage: <Accordion closeOthers openFirst onOpen={(index) => …}><AccordionItem title="Question"><p className="pb-5">Answer</p></AccordionItem></Accordion>
// open item gets .active, its title aria-expanded; padding goes on the children, not the content
import { Children, createContext, isValidElement, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useLatest } from "../../hooks/useLatest.ts";
import { _cx } from "../../lib/_cx.ts";

type AccordionProps = ComponentProps<"div"> & {
    closeOthers?: boolean;
    openFirst?: boolean;
    duration?: number;
    /** after the animation */
    onOpen?: (index: number) => void;
    onClose?: (index: number) => void;
};

type AccordionItemProps = Omit<ComponentProps<"div">, "title"> & {
    title: ReactNode;
    titleClassName?: string;
    contentClassName?: string;
};

type AccordionContext = {
    openItems: number[];
    duration: number;
    set: (index: number, open: boolean) => void;
    done: (index: number, open: boolean) => void;
};

const _AccordionContext = createContext<AccordionContext | null>(null);
const _IndexContext = createContext(0);

export function Accordion({ closeOthers = true, openFirst = true, duration = 300, onOpen, onClose, children, ...props }: AccordionProps) {
    const [_openItems, _setOpenItems] = useState<number[]>(openFirst ? [0] : []);
    const _onOpen = useLatest(onOpen);
    const _onClose = useLatest(onClose);

    const _set = useCallback(
        (index: number, open: boolean) =>
            _setOpenItems((items) => {
                if (!open) return items.filter((item) => item !== index);
                if (items.includes(index)) return items;
                return closeOthers ? [index] : [...items, index];
            }),
        [closeOthers]
    );

    const _done = useCallback((index: number, open: boolean) => (open ? _onOpen : _onClose).current?.(index), [_onOpen, _onClose]);

    const _context = useMemo(() => ({ openItems: _openItems, duration, set: _set, done: _done }), [_openItems, duration, _set, _done]);

    return (
        <div {...props}>
            <_AccordionContext.Provider value={_context}>
                {Children.toArray(children).map((child, index) => (
                    <_IndexContext.Provider key={isValidElement(child) ? child.key : index} value={index}>
                        {child}
                    </_IndexContext.Provider>
                ))}
            </_AccordionContext.Provider>
        </div>
    );
}

export function AccordionItem({ title, titleClassName, contentClassName, className, children, ...props }: AccordionItemProps) {
    const _accordion = useContext(_AccordionContext);
    const _index = useContext(_IndexContext);
    const _id = useId();
    const _content = useRef<HTMLDivElement>(null);
    const _open = _accordion?.openItems.includes(_index) ?? false;
    const _set = _accordion?.set;
    const _duration = _accordion?.duration ?? 300;
    const _done = _accordion?.done;

    // react only renders hidden as a boolean, so after the first render the effects own it
    const [_hidden] = useState(!_open);
    const _wasOpen = useRef(_open);

    // until-found so find in page can open it
    useLayoutEffect(() => {
        const _element = _content.current;
        if (_hidden) _element?.setAttribute("hidden", "until-found");

        return () => _element?.getAnimations().forEach((animation) => animation.cancel());
    }, [_hidden]);

    useLayoutEffect(() => {
        const _element = _content.current;
        if (!_element || _wasOpen.current === _open) return;
        _wasOpen.current = _open;

        // turns around from where it is
        const _from = _element.hidden ? 0 : _element.offsetHeight;
        _element.getAnimations().forEach((animation) => animation.cancel());
        _element.removeAttribute("hidden");

        const _finish = () => {
            _element.style.overflow = "";
            if (!_open) _element.setAttribute("hidden", "until-found");
            _done?.(_index, _open);
        };

        const _time = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : _duration;
        if (!_time) return _finish();

        _element.style.overflow = "hidden";
        _element.animate({ height: [`${_from}px`, `${_open ? _element.offsetHeight : 0}px`] }, { duration: _time, easing: "ease" }).onfinish = _finish;
    }, [_open, _duration, _done, _index]);

    useEffect(() => {
        const _element = _content.current;
        if (!_element || !_set) return;

        const _onMatch = () => _set(_index, true);
        _element.addEventListener("beforematch", _onMatch);

        return () => _element.removeEventListener("beforematch", _onMatch);
    }, [_set, _index]);

    return (
        <div className={_cx(className, _open && "active")} {...props}>
            <button className={titleClassName} type="button" aria-expanded={_open} aria-controls={_id} onClick={() => _set?.(_index, !_open)}>
                {title}
            </button>
            <div ref={_content} id={_id} className={contentClassName} hidden={_hidden}>
                {children}
            </div>
        </div>
    );
}
