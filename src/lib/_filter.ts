// case-insensitive text match for live search lists and suggestions
// usage: _filter.list(items, query, (item) => item.title)
export const _filter = {
    match(text: unknown, query: string) {
        return String(text).toLowerCase().includes(query.trim().toLowerCase());
    },

    list<T>(items: T[], query: string, getText: (item: T) => unknown = (item) => item) {
        return items.filter((item) => _filter.match(getText(item), query));
    },
};
