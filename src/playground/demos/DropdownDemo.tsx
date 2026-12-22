"use client";

import { useState } from "react";
import { Dropdown, DropdownClose, DropdownItem, DropdownPanel, DropdownToggle } from "../../index.ts";

const _menus = [
    { name: "Products", links: ["Analytics", "Automation", "Reports"] },
    { name: "Docs", href: "#dropdown-docs", links: ["Guides", "API"] },
];

const _shared = [
    { name: "Work", width: "w-52", links: ["Branding", "Websites", "Campaigns"] },
    { name: "Studio", width: "w-36", links: ["About", "Careers"] },
    { name: "Shop", width: "w-44", links: ["Chairs", "Tables", "Lamps", "Rugs"] },
];

const _drill = [
    { name: "Services", links: ["Branding", "Websites"] },
    { name: "Studio", links: ["About", "Team", "Careers"] },
];

const _label = "border-b border-neutral-100 py-2.5 font-mono text-xs text-neutral-500";
const _toggle = "flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-neutral-100 group-data-open/item:bg-neutral-100";
const _link = "block rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-neutral-100";
const _back = "transition-[translate,opacity,visibility] duration-500 ease-out-expo group-data-open/nav:invisible group-data-open/nav:-translate-x-8 group-data-open/nav:opacity-0";

const _Chevron = ({ className = "size-4 transition-transform duration-300 group-data-open/item:rotate-180", d = "m6 9 6 6 6-6" }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
    </svg>
);

const _Links = ({ links }: { links: string[] }) =>
    links.map((link) => (
        <li key={link}>
            <a className={_link} href="#dropdown">
                {link}
            </a>
        </li>
    ));

export function DropdownDemo() {
    const [_event, _setEvent] = useState("–");

    return (
        <div className="space-y-3">
            <div className="min-h-56 rounded-xl bg-white px-4 pb-4">
                <p className={_label}>last event: {_event}</p>
                <Dropdown className="relative pt-3" aria-label="Basic" onChange={(index) => _setEvent(`change, ${index}`)}>
                    <ul className="flex flex-wrap gap-1">
                        {_menus.map((menu) => (
                            <DropdownItem key={menu.name} className="group/item relative">
                                <DropdownToggle className={_toggle} href={menu.href}>
                                    {menu.name}
                                    <_Chevron />
                                </DropdownToggle>
                                <DropdownPanel className="invisible absolute top-full left-0 z-10 -translate-y-2 pt-2 opacity-0 transition-[opacity,translate,visibility] duration-300 ease-out-expo data-open:visible data-open:translate-y-0 data-open:opacity-100">
                                    <ul className="w-40 rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-neutral-200">
                                        <_Links links={menu.links} />
                                    </ul>
                                </DropdownPanel>
                            </DropdownItem>
                        ))}
                    </ul>
                </Dropdown>
            </div>

            <div className="min-h-64 rounded-xl bg-white px-4 pb-4">
                <p className={_label}>one background, slides between</p>
                <Dropdown className="group/nav relative mt-3" aria-label="One background">
                    <div className="pointer-events-none absolute top-(--dropdown-y) left-(--dropdown-x) h-(--dropdown-height) w-(--dropdown-width) rounded-xl bg-white opacity-0 shadow-lg ring-1 ring-neutral-200 transition-opacity duration-300 ease-out-expo group-data-open/nav:opacity-100 group-data-switch/nav:transition-[opacity,left,top,width,height]" />
                    <ul className="flex justify-center">
                        {_shared.map((menu) => (
                            <DropdownItem key={menu.name} className="group/item">
                                <DropdownToggle className={_toggle}>{menu.name}</DropdownToggle>
                                <DropdownPanel className="invisible absolute inset-x-0 top-full z-10 mx-auto mt-2 w-fit opacity-0 transition-[opacity,translate,visibility] duration-300 ease-out-expo data-open:visible data-open:opacity-100 data-[from=left]:-translate-x-12 data-[from=right]:translate-x-12">
                                    <ul className={`${menu.width} p-1.5`}>
                                        <_Links links={menu.links} />
                                    </ul>
                                </DropdownPanel>
                            </DropdownItem>
                        ))}
                    </ul>
                </Dropdown>
            </div>

            <div className="rounded-xl bg-white px-4 pb-4">
                <p className={_label}>drill-down, click only</p>
                <Dropdown className="group/nav relative h-52 overflow-hidden" aria-label="Drill-down" hover={false}>
                    <ul className="pt-3">
                        {_drill.map((menu) => (
                            <DropdownItem key={menu.name}>
                                <DropdownToggle className={`flex w-full cursor-pointer items-center justify-between py-2 text-xl font-medium ${_back}`}>
                                    {menu.name}
                                    <_Chevron className="size-5 text-neutral-400" d="m9 6 6 6-6 6" />
                                </DropdownToggle>
                                <DropdownPanel className="invisible absolute inset-0 translate-x-full bg-white pt-3 transition-[translate,visibility] duration-500 ease-out-expo data-open:visible data-open:translate-x-0">
                                    <DropdownClose className="flex cursor-pointer items-center gap-1 py-1 text-sm text-neutral-500">
                                        <_Chevron className="size-4" d="m15 6-6 6 6 6" />
                                        Back
                                    </DropdownClose>
                                    <ul className="-mx-3 pt-1">
                                        <_Links links={menu.links} />
                                    </ul>
                                </DropdownPanel>
                            </DropdownItem>
                        ))}
                    </ul>
                </Dropdown>
            </div>
        </div>
    );
}
