"use client";

import { useState } from "react";
import { Tab, TabList, TabPanel, TabPanels, Tabs } from "../../index.ts";

const _plans = [
    { name: "Starter", text: "Click a tab, or focus one and use the arrow keys, Home and End." },
    { name: "Team", text: "Panels stay in the HTML, the closed ones are only hidden." },
    { name: "Studio", text: "Each tab opens the panel in the same position." },
];

const _tab = "cursor-pointer rounded-lg border border-neutral-200 px-3 py-1.5 text-sm transition-colors duration-200 hover:bg-neutral-100 aria-selected:border-neutral-950 aria-selected:bg-neutral-950 aria-selected:text-white";
const _label = "border-b border-neutral-100 py-2.5 font-mono text-xs text-neutral-500";
const _text = "text-sm text-neutral-500";

export function TabsDemo() {
    const [_event, _setEvent] = useState("–");

    return (
        <div className="space-y-3">
            <div className="rounded-xl bg-white px-4 pb-4">
                <p className={_label}>last event: {_event}</p>
                <Tabs className="space-y-3 pt-3" onChange={(index) => _setEvent(`change, ${index}`)}>
                    <TabList className="flex flex-wrap gap-1" aria-label="Plans">
                        {_plans.map((plan) => (
                            <Tab key={plan.name} className={_tab}>
                                {plan.name}
                            </Tab>
                        ))}
                    </TabList>
                    <TabPanels>
                        {_plans.map((plan) => (
                            <TabPanel key={plan.name} className={_text}>
                                {plan.text}
                            </TabPanel>
                        ))}
                    </TabPanels>
                </Tabs>
            </div>

            <div className="rounded-xl bg-white px-4 pb-4">
                <p className={_label}>starts on the second, nested</p>
                <Tabs className="space-y-3 pt-3" defaultActive={1}>
                    <TabList className="flex flex-wrap gap-1" aria-label="Sections">
                        <Tab className={_tab}>One</Tab>
                        <Tab className={_tab}>Two</Tab>
                    </TabList>
                    <TabPanels>
                        <TabPanel className={_text}>
                            <a className="underline underline-offset-4 hover:text-neutral-950" href="#tabs-nested-2">
                                Open Two, then Nested 2 by hash
                            </a>
                        </TabPanel>
                        <TabPanel>
                            <Tabs className="space-y-3 rounded-lg border border-neutral-100 p-3">
                                <TabList className="flex flex-wrap gap-1" aria-label="Nested sections">
                                    <Tab className={_tab}>Nested 1</Tab>
                                    <Tab className={_tab}>Nested 2</Tab>
                                </TabList>
                                <TabPanels className={_text}>
                                    <TabPanel>Its own tabs, the outer ones stay as they are.</TabPanel>
                                    <TabPanel id="tabs-nested-2">Opens from the url too, with #tabs-nested-2.</TabPanel>
                                </TabPanels>
                            </Tabs>
                        </TabPanel>
                    </TabPanels>
                </Tabs>
            </div>
        </div>
    );
}
