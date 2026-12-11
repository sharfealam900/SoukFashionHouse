
import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

export default function useQueryParams() {
    const [searchParams, setSearchParams] = useSearchParams();

    const getParam = useCallback(
        (key, fallback = "") => {
            return searchParams.get(key) ?? fallback;
        },
        [searchParams]
    );

    const updateParams = useCallback(
        (updates, options = {}) => {
            setSearchParams(
                (currentParams) => {
                    const params = new URLSearchParams(currentParams);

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

                    return params;
                },
                { replace: options.replace ?? false }
            );
        },
        [setSearchParams]
    );

    const removeParams = useCallback(
        (keys) => {
            setSearchParams((currentParams) => {
                const params = new URLSearchParams(currentParams);

                keys.forEach((key) => params.delete(key));

                return params;
            });
        },
        [setSearchParams]
    );

    const clearParams = useCallback(() => {
        setSearchParams({});
    }, [setSearchParams]);

    return {
        searchParams,
        getParam,
        updateParams,
        removeParams,
        clearParams,
    };
}
