
export const getQueryParams = () => {
    return new URLSearchParams(window.location.search);
};

export const getQueryParam = (key, fallback = "") => {
    const params = getQueryParams();
    return params.get(key) ?? fallback;
};

export const updateQueryParams = (updates, options = {}) => {
    const params = getQueryParams();

    Object.entries(updates).forEach(([key, value]) => {
        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {
            params.delete(key);
        } else {
            params.set(key, String(value));
        }
    });

    if (options.resetPage) {
        params.set("page", "1");
    }

    const query = params.toString();
    const url = query
        ? `${window.location.pathname}?${query}`
        : window.location.pathname;

    window.history.replaceState(
        window.history.state,
        "",
        url
    );

    window.dispatchEvent(new PopStateEvent("popstate"));
};

export const removeQueryParams = (keys) => {
    const params = getQueryParams();

    keys.forEach((key) => params.delete(key));

    const query = params.toString();
    const url = query
        ? `${window.location.pathname}?${query}`
        : window.location.pathname;

    window.history.replaceState(
        window.history.state,
        "",
        url
    );

    window.dispatchEvent(new PopStateEvent("popstate"));
};
