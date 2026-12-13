"use client";

import { useState } from "react";
import { Accordion, AccordionItem } from "../../index.ts";

const _faq = [
    { q: "Can more than one be open?", a: "Yes, pass closeOthers={false}, like the list below." },
    { q: "What if I click while it animates?", a: "It turns around from where it is, fast clicks never leave it half open." },
    { q: "Does find in page work on closed ones?", a: "In Chrome and Edge, Ctrl/Cmd + F opens the one holding the match, like this kiwi." },
];

const _title = "group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-sm font-medium hover:text-neutral-500";

const _Chevron = () => (
    <svg className="size-4 shrink-0 transition-transform duration-300 group-aria-expanded:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
    </svg>
);

export function AccordionDemo() {
    const [_event, _setEvent] = useState("–");

    return (
        <div className="space-y-3">
            <div className="rounded-xl bg-white px-4 pb-1">
                <p className="border-b border-neutral-100 py-2.5 font-mono text-xs text-neutral-500">last event: {_event}</p>
                <Accordion onOpen={(index) => _setEvent(`open, ${index}`)} onClose={(index) => _setEvent(`close, ${index}`)}>
                    {_faq.map((item) => (
                        <AccordionItem
                            key={item.q}
                            className="border-b border-neutral-100 last:border-b-0"
                            titleClassName={_title}
                            title={
                                <>
                                    {item.q}
                                    <_Chevron />
                                </>
                            }
                        >
                            <p className="pb-3 text-sm text-neutral-500">{item.a}</p>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>

            <div className="rounded-xl bg-white px-4 pb-1">
                <p className="border-b border-neutral-100 py-2.5 font-mono text-xs text-neutral-500">many open, nested</p>
                <Accordion closeOthers={false} openFirst={false}>
                    {[1, 2].map((i) => (
                        <AccordionItem
                            key={i}
                            className="border-b border-neutral-100 last:border-b-0"
                            titleClassName={_title}
                            title={
                                <>
                                    Section {i}
                                    <_Chevron />
                                </>
                            }
                        >
                            <div className="pb-3 text-sm text-neutral-500">
                                <p>Stays open when the other one opens.</p>
                                {i === 2 && (
                                    <Accordion className="mt-2 rounded-lg border border-neutral-100 px-3">
                                        {[1, 2].map((j) => (
                                            <AccordionItem
                                                key={j}
                                                className="border-b border-neutral-100 last:border-b-0"
                                                titleClassName={_title}
                                                title={
                                                    <>
                                                        Nested 2.{j}
                                                        <_Chevron />
                                                    </>
                                                }
                                            >
                                                <p className="pb-3">Its own accordion, it closes its siblings only.</p>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                )}
                            </div>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
}
