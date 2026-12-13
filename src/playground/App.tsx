import { ComponentCard } from "./ComponentCard.tsx";
import { _registry } from "./_registry.ts";

const _items = _registry.flatMap((group) => group.items);
const _readyCount = _items.filter((item) => item.ready).length;

export function App() {
    return (
        <main className="min-h-dvh">
            <section className="px-4 pt-20 pb-16 md:pt-32">
                <div className="mx-auto max-w-295">
                    <h1 className="mb-6 font-display text-[--spacing(13)] leading-[0.95] font-semibold tracking-tight md:text-[--spacing(20)]">
                        Anthony React Toolkits<span className="text-kit-accent">.</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-kit-muted md:text-xl">
                        SSR-safe React ports of Anthony Toolkits, for Next.js and Sitecore. {_readyCount} of {_items.length} ported.
                    </p>
                </div>
            </section>
            <section className="px-4 pb-24 md:pb-32">
                <div className="mx-auto max-w-295 space-y-16 md:space-y-24">
                    {_registry.map((group) => (
                        <div key={group.category}>
                            <h2 className="mb-8 border-b border-kit-line pb-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">{group.category}</h2>
                            <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
                                {group.items.map((item) => (
                                    <ComponentCard key={item.label} {...item} />
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
