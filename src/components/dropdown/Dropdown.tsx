"use client";

// menus that open on hover, click, tap or keyboard, the animation is your own css
// usage: <Dropdown className="relative" onChange={(index) => …}><ul><DropdownItem className="relative"><DropdownToggle>Products</DropdownToggle><DropdownPanel className="invisible absolute data-open:visible">…</DropdownPanel></DropdownItem></ul></Dropdown>
// a panel can sit anywhere in the Dropdown: <DropdownToggle aria-controls="shop"> with <DropdownPanel id="shop">
// css: the open item and panel get data-open, the other panels data-side="before" | "after"
// css: a panel starts from data-from="left" | "right", the closing one leaves to the other side
// css: the root gets data-open, data-switch while moving between items, and the panel's --dropdown-width, -height, -x, -y
import { createContext, useContext, useEffect, useId, useMemo, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { flushSync } from "react-dom";
import { useLatest } from "../../hooks/useLatest.ts";
import { _event } from "../../lib/_event.ts";

type DropdownProps = Omit<ComponentPropsWithoutRef<"nav">, "onChange"> & {
    as?: "nav" | "header" | "div";
    /** false opens on click only */
    hover?: boolean;
    delay?: number;
    closeDelay?: number;
    onOpen?: () => void;
    onClose?: () => void;
    /** -1 when closed */
    onChange?: (index: number) => void;
};

/** a link: a mouse click goes to it, the first tap opens */
type DropdownToggleProps = (ComponentPropsWithoutRef<"button"> & { href?: undefined }) | (ComponentPropsWithoutRef<"a"> & { href: string });

type ItemContext = {
    panelId: string;
    setPanelId: (id: string) => void;
};

// the open panel's id
const _ActiveContext = createContext("");
const _ItemContext = createContext<ItemContext | null>(null);

const _getItems = (root: HTMLElement) =>
    [...root.querySelectorAll<HTMLElement>("[data-dropdown-item]")].flatMap((item) => {
        const _toggle = item.querySelector<HTMLElement>("[data-dropdown-toggle]");
        const _panel = document.getElementById(_toggle?.getAttribute("aria-controls") ?? "");
        return _toggle && _panel ? [{ item, toggle: _toggle, panel: _panel }] : [];
    });

// offsets ignore transforms, so a panel mid animation still measures right
const _offset = (element: HTMLElement, root: HTMLElement) => {
    let _x = 0;
    let _y = 0;
    let _element: HTMLElement | null = element;
    for (; _element && _element !== root; _element = _element.offsetParent as HTMLElement | null) {
        _x += _element.offsetLeft;
        _y += _element.offsetTop;
    }
    if (_element) return [_x, _y];

    const _rect = element.getBoundingClientRect();
    const _rootRect = root.getBoundingClientRect();
    return [_rect.left - _rootRect.left, _rect.top - _rootRect.top];
};

// a visibility transition keeps it hidden on the first frame, so it tries again
const _focus = (element?: HTMLElement | null) => {
    element?.focus();
    if (element && document.activeElement !== element) requestAnimationFrame(() => requestAnimationFrame(() => element.focus()));
};

export function Dropdown({ as = "nav", hover = true, delay = 100, closeDelay = 300, onOpen, onClose, onChange, children, ...props }: DropdownProps) {
    const _Root = as as "nav";
    const _ref = useRef<HTMLElement>(null);
    const _active = useRef("");
    const [_state, _setState] = useState({ active: "", switched: false });
    const _options = useLatest({ hover, delay, closeDelay, onOpen, onClose, onChange });

    useEffect(() => {
        const _root = _ref.current;
        if (!_root) return;

        const _abort = new AbortController();
        const _fine = window.matchMedia("(hover: hover) and (pointer: fine)");
        let _timer = 0;
        let _offSize: (() => void) | null = null;

        const _find = (element: EventTarget | null) => _getItems(_root).find(({ item, panel }) => item.contains(element as Node) || panel.contains(element as Node));
        const _findToggle = (element: EventTarget | null) => _getItems(_root).find(({ toggle }) => toggle.contains(element as Node));

        const _later = (callback: () => void, time: number) => {
            clearTimeout(_timer);
            _timer = window.setTimeout(callback, time);
        };

        const _vars = () => {
            const _panel = document.getElementById(_active.current);
            if (!_panel) return;

            const [_x, _y] = _offset(_panel, _root);
            _root.style.setProperty("--dropdown-width", `${_panel.offsetWidth}px`);
            _root.style.setProperty("--dropdown-height", `${_panel.offsetHeight}px`);
            _root.style.setProperty("--dropdown-x", `${_x}px`);
            _root.style.setProperty("--dropdown-y", `${_y}px`);
        };

        // renders right away, so the attributes below land in the same frame
        const _set = (active: string, switched: boolean) => {
            _active.current = active;
            flushSync(() => _setState({ active, switched }));

            const _items = _getItems(_root);
            const _index = _items.findIndex(({ panel }) => panel.id === active);
            _items.forEach(({ panel }, index) => {
                if (index === _index) panel.removeAttribute("data-from");
                if (_index < 0 || index === _index) panel.removeAttribute("data-side");
                else panel.dataset.side = index < _index ? "before" : "after";
            });

            _offSize?.();
            const _panel = _items[_index]?.panel;
            _offSize = _panel ? _event.observeResize(_vars, _panel) : null;

            return _index;
        };

        // x: the mouse x, so the panel comes in from that side of the toggle
        const _open = (id: string, x: number | null = null) => {
            clearTimeout(_timer);
            if (id === _active.current) return;

            const _items = _getItems(_root);
            const _index = _items.findIndex(({ panel }) => panel.id === id);
            const _next = _items[_index];
            if (!_next) return;

            const _lastIndex = _items.findIndex(({ panel }) => panel.id === _active.current);
            const _last = _items[_lastIndex];
            const _rect = _next.toggle.getBoundingClientRect();

            let _from: "left" | "right" | null = null;
            if (_last) _from = _index > _lastIndex ? "left" : "right";
            else if (x !== null) _from = x < _rect.left + _rect.width / 2 ? "left" : "right";

            // the start side, without a transition so it doesn't slide there first
            _next.panel.style.transition = "none";
            if (_from) _next.panel.dataset.from = _from;
            else _next.panel.removeAttribute("data-from");
            void _next.panel.offsetWidth;
            _next.panel.style.transition = "";
            if (_last) _last.panel.dataset.from = _from === "left" ? "right" : "left";

            _set(id, !!_last);
            if (!_last) _options.current.onOpen?.();
            _options.current.onChange?.(_index);
        };

        // focus: true puts focus back on the toggle if it was in the panel, e.g. a back button
        const _close = (focus = false) => {
            clearTimeout(_timer);
            if (!_active.current) return;

            const _last = _getItems(_root).find(({ panel }) => panel.id === _active.current);
            const _hadFocus = focus && (_last?.item.contains(document.activeElement) || _last?.panel.contains(document.activeElement));

            _set("", false);
            if (_hadFocus) _focus(_last?.toggle);

            _options.current.onClose?.();
            _options.current.onChange?.(-1);
        };

        const _on = <K extends keyof HTMLElementEventMap>(type: K, callback: (e: HTMLElementEventMap[K]) => void) => _root.addEventListener(type, callback, { signal: _abort.signal });

        _on("pointerover", (e) => {
            if (!_options.current.hover || e.pointerType !== "mouse") return;

            const _id = _find(e.target)?.panel.id ?? "";
            if (_id === _active.current) return clearTimeout(_timer);
            if (_id) _later(() => _open(_id, e.clientX), _options.current.delay);
            else _later(_close, _options.current.closeDelay);
        });

        _on("pointerleave", (e) => {
            if (_options.current.hover && e.pointerType === "mouse") _later(_close, _options.current.closeDelay);
        });

        _on("click", (e) => {
            const _target = e.target as Element;
            if (_target.closest("[data-dropdown-close]")) return _close(true);

            const _item = _findToggle(_target);
            if (!_item) {
                // next.js links don't reload the page, so it would stay open
                const _link = _target.closest<HTMLAnchorElement>("a[href]");
                const _newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || _link?.target === "_blank";
                if (_link && !_newTab) _close();
                return;
            }

            const { toggle, panel } = _item;
            const _byHover = _options.current.hover && _fine.matches && e.detail > 0;

            // a link opens on the first tap, goes on the second, with a mouse it just goes
            if (toggle.matches("a[href]") && (_byHover || _active.current === panel.id)) return;
            e.preventDefault();

            if (!_byHover && _active.current === panel.id) _close();
            else _open(panel.id, _byHover ? e.clientX : null);
        });

        _on("keydown", (e) => {
            if (e.key === "Escape") return _close(true);

            const _item = _findToggle(e.target);
            if (e.key !== "ArrowDown" || !_item) return;

            e.preventDefault();
            _open(_item.panel.id);
            _focus(_item.panel.querySelector<HTMLElement>("a[href], button, input, select, textarea, [tabindex]"));
        });

        _on("focusin", (e) => {
            const _item = _find(e.target);
            if (_item?.panel.id === _active.current) return;
            // a tap focuses the toggle first, its click switches the panels
            if (_item && !(e.target as Element).matches(":focus-visible")) return;
            _close();
        });

        _on("focusout", (e) => {
            if (e.relatedTarget && !_root.contains(e.relatedTarget as Node)) _close();
        });

        document.addEventListener("pointerdown", (e) => !_find(e.target) && _close(), { signal: _abort.signal });

        const _offResize = _event.resize(_vars);

        return () => {
            clearTimeout(_timer);
            _abort.abort();
            _offSize?.();
            _offResize();
        };
    }, [_options]);

    return (
        <_Root {...props} ref={_ref} data-open={_state.active ? "" : undefined} data-switch={_state.switched ? "" : undefined}>
            <_ActiveContext.Provider value={_state.active}>{children}</_ActiveContext.Provider>
        </_Root>
    );
}

export function DropdownItem({ children, ...props }: ComponentPropsWithoutRef<"li">) {
    const _active = useContext(_ActiveContext);
    const [_panelId, _setPanelId] = useState(useId());
    const _context = useMemo(() => ({ panelId: _panelId, setPanelId: _setPanelId }), [_panelId]);

    return (
        <li {...props} data-dropdown-item="" data-open={_panelId === _active ? "" : undefined}>
            <_ItemContext.Provider value={_context}>{children}</_ItemContext.Provider>
        </li>
    );
}

export function DropdownToggle(props: DropdownToggleProps) {
    const _active = useContext(_ActiveContext);
    const _item = useContext(_ItemContext);
    const _controls = props["aria-controls"];
    const _panelId = _controls ?? _item?.panelId;
    const _setPanelId = _item?.setPanelId;

    useEffect(() => {
        if (_controls) _setPanelId?.(_controls);
    }, [_controls, _setPanelId]);

    const _shared = { "aria-controls": _panelId, "aria-expanded": !!_active && _panelId === _active, "data-dropdown-toggle": "" };

    if (props.href !== undefined) return <a {...props} {..._shared} />;
    return <button type="button" {...props} {..._shared} />;
}

export function DropdownPanel({ id, children, ...props }: ComponentPropsWithoutRef<"div">) {
    const _active = useContext(_ActiveContext);
    const _item = useContext(_ItemContext);
    const _ref = useRef<HTMLDivElement>(null);
    const _id = id ?? _item?.panelId;
    const _open = !!_active && _id === _active;
    const _setPanelId = _item?.setPanelId;

    useEffect(() => {
        if (id) _setPanelId?.(id);
    }, [id, _setPanelId]);

    // react 18 drops the inert prop
    useEffect(() => {
        if (_ref.current) _ref.current.inert = !_open;
    }, [_open]);

    return (
        <div {...props} ref={_ref} id={_id} data-open={_open ? "" : undefined}>
            {children}
        </div>
    );
}

/** closes the panel it's in, e.g. a back button */
export function DropdownClose(props: ComponentPropsWithoutRef<"button">) {
    return <button type="button" {...props} data-dropdown-close="" />;
}
