// short usage for each ported card, lines up to 55 characters fit without scrolling
export const _snippets = {
    useInview: `const { ref, visible } = useInview({
    once: false,
    ratio: 0.5,
});

<div
    ref={ref}
    className={visible ? "opacity-100" : "opacity-0"}
/>`,

    useMediaQuery: `const _desktop = useMediaQuery("(min-width: 768px)");

{_desktop && <p>768px and up</p>}`,

    useBreakpoint: `const _breakpoint = useBreakpoint([0, 768, 1024]);

{_breakpoint === 768 && <p>768 to 1023px</p>}`,

    event: `useResize((state) => {
    if (state !== "after") return;
    console.log(window.innerWidth);
});

useScroll(() => console.log(window.scrollY));

const _ref = useObserveResize<HTMLDivElement>(
    (element) => console.log(element.offsetHeight),
);

<div ref={_ref} />`,

    filter: `const [_query, _setQuery] = useState("");
const _results = _filter.list(
    items,
    _query,
    (item) => item.title,
);

<input
    value={_query}
    onChange={(e) => _setQuery(e.target.value)}
/>`,

    accordion: `<Accordion
    closeOthers={false}
    onOpen={(index) => console.log(index)}
>
    <AccordionItem title="Question 1">
        <p className="pb-5">Answer 1</p>
    </AccordionItem>
    <AccordionItem title="Question 2">
        <p className="pb-5">Answer 2</p>
    </AccordionItem>
</Accordion>`,

    tabs: `<Tabs
    defaultActive={1}
    onChange={(index) => console.log(index)}
>
    <TabList className="flex gap-1" aria-label="Plans">
        <Tab
            className="
                aria-selected:bg-blue-600
                aria-selected:text-white
            "
        >
            Tab 1
        </Tab>
        <Tab
            className="
                aria-selected:bg-blue-600
                aria-selected:text-white
            "
        >
            Tab 2
        </Tab>
    </TabList>
    <TabPanels>
        <TabPanel>Content 1</TabPanel>
        <TabPanel id="tab2">
            Content 2, /page/#tab2 opens it
        </TabPanel>
    </TabPanels>
</Tabs>`,

    dropdown: `<Dropdown
    className="relative"
    aria-label="Main"
    onChange={(index) => console.log(index)}
>
    <ul className="flex">
        <DropdownItem className="relative">
            <DropdownToggle>Products</DropdownToggle>
            <DropdownPanel
                className="
                    absolute top-full left-0 pt-2
                    invisible data-open:visible
                    opacity-0 data-open:opacity-100
                    transition-[opacity,visibility]
                "
            >
                Links
            </DropdownPanel>
        </DropdownItem>
        <li><a href="/pricing">Pricing</a></li>
    </ul>
</Dropdown>

// mega menu, the panel can sit outside the item
<Dropdown as="header" className="relative">
    <ul>
        <DropdownItem>
            <DropdownToggle
                href="/shop"
                aria-controls="shop"
            >
                Shop
            </DropdownToggle>
        </DropdownItem>
    </ul>
    <DropdownPanel
        id="shop"
        className="
            absolute inset-x-0 top-full
            invisible data-open:visible
        "
    >
        Links
    </DropdownPanel>
</Dropdown>`,
};
