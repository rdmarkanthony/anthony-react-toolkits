"use client";

// buttons that switch between content panels, matched by order, nestable
// usage: <Tabs onChange={(index) => …}><TabList><Tab>One</Tab><Tab>Two</Tab></TabList><TabPanels><TabPanel>…</TabPanel><TabPanel id="two">…</TabPanel></TabPanels></Tabs>
// active tab gets aria-selected; a url hash to a panel or inside it opens that tab, e.g. /page/#two
import { Children, createContext, isValidElement, useCallback, useContext, useEffect, useId, useMemo, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from "react";
import { useLatest } from "../../hooks/useLatest.ts";

type TabsProps = Omit<ComponentProps<"div">, "onChange"> & {
    defaultActive?: number;
    /** the parent controls the tab, update it in onChange */
    active?: number;
    onChange?: (index: number) => void;
};

type TabsContext = {
    id: string;
    active: number;
    panelIds: Record<number, string>;
    show: (index: number) => void;
    setPanelId: (index: number, id: string) => void;
};

const _TabsContext = createContext<TabsContext | null>(null);
const _IndexContext = createContext(0);

const _withIndex = (children: ReactNode) =>
    Children.toArray(children).map((child, index) => (
        <_IndexContext.Provider key={isValidElement(child) ? child.key : index} value={index}>
            {child}
        </_IndexContext.Provider>
    ));

const _hashTarget = () => {
    const _id = window.location.hash.slice(1).split("?")[0];

    // a malformed hash like #% throws
    try {
        return _id ? document.getElementById(decodeURIComponent(_id)) : null;
    } catch {
        return null;
    }
};

export function Tabs({ defaultActive = 0, active, onChange, children, ...props }: TabsProps) {
    const _id = useId();
    const [_ownActive, _setOwnActive] = useState(defaultActive);
    const [_panelIds, _setPanelIds] = useState<Record<number, string>>({});
    const _active = active ?? _ownActive;
    const _latestActive = useLatest(_active);
    const _onChange = useLatest(onChange);

    const _show = useCallback(
        (index: number) => {
            if (index === _latestActive.current) return;
            _setOwnActive(index);
            _onChange.current?.(index);
        },
        [_latestActive, _onChange]
    );

    const _setPanelId = useCallback((index: number, id: string) => _setPanelIds((ids) => (ids[index] === id ? ids : { ...ids, [index]: id })), []);

    const _context = useMemo(() => ({ id: _id, active: _active, panelIds: _panelIds, show: _show, setPanelId: _setPanelId }), [_id, _active, _panelIds, _show, _setPanelId]);

    return (
        <div {...props}>
            <_TabsContext.Provider value={_context}>{children}</_TabsContext.Provider>
        </div>
    );
}

export function TabList({ onKeyDown, children, ...props }: ComponentProps<"div">) {
    const _move = (e: KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(e);
        // alt/cmd + arrow is back and forward in the browser
        if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;

        const _tabs = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')];
        const _index = _tabs.findIndex((tab) => tab === e.target);
        if (_index === -1) return;

        const _keys: Record<string, number> = { ArrowLeft: _index - 1, ArrowRight: _index + 1, Home: 0, End: _tabs.length - 1 };
        const _to = _keys[e.key];
        if (_to === undefined) return;

        e.preventDefault();
        const _next = _tabs.at(_to % _tabs.length);
        _next?.focus();
        _next?.click();
    };

    return (
        <div {...props} role="tablist" onKeyDown={_move}>
            {_withIndex(children)}
        </div>
    );
}

export function Tab({ onClick, children, ...props }: Omit<ComponentProps<"button">, "id">) {
    const _tabs = useContext(_TabsContext);
    const _index = useContext(_IndexContext);
    const _active = _tabs?.active === _index;

    return (
        <button
            type="button"
            {...props}
            id={_tabs ? `${_tabs.id}-tab-${_index}` : undefined}
            role="tab"
            aria-selected={_active}
            aria-controls={_tabs?.panelIds[_index]}
            tabIndex={_active ? 0 : -1}
            onClick={(e) => {
                onClick?.(e);
                if (!e.defaultPrevented) _tabs?.show(_index);
            }}
        >
            {children}
        </button>
    );
}

export function TabPanels({ children, ...props }: ComponentProps<"div">) {
    return <div {...props}>{_withIndex(children)}</div>;
}

export function TabPanel({ id, children, ...props }: ComponentProps<"div">) {
    const _tabs = useContext(_TabsContext);
    const _index = useContext(_IndexContext);
    const _id = id ?? (_tabs ? `${_tabs.id}-panel-${_index}` : undefined);
    const _show = _tabs?.show;
    const _setPanelId = _tabs?.setPanelId;

    useEffect(() => {
        if (_id) _setPanelId?.(_index, _id);
    }, [_id, _index, _setPanelId]);

    useEffect(() => {
        if (!_id || !_show) return;

        const _showHash = () => {
            const _target = _hashTarget();
            if (_target && document.getElementById(_id)?.contains(_target)) _show(_index);
        };

        _showHash();
        window.addEventListener("hashchange", _showHash);

        return () => window.removeEventListener("hashchange", _showHash);
    }, [_id, _index, _show]);

    return (
        <div {...props} id={_id} role="tabpanel" aria-labelledby={_tabs ? `${_tabs.id}-tab-${_index}` : undefined} hidden={_tabs?.active !== _index}>
            {children}
        </div>
    );
}
