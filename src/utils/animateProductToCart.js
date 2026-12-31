
export function animateProductToCart({
    imageUrl,
    sourceElement,
    mobileDuration = 3600,
}) {
    if (typeof window === "undefined" || !document.body) return;

    const targets = Array.from(
        document.querySelectorAll('[data-cart-target="true"]')
    );

    const target = targets.find((element) => {
        const rect = element.getBoundingClientRect();
        const style = window.getComputedStyle(element);

        return (
            rect.width > 0 &&
            rect.height > 0 &&
            style.display !== "none" &&
            style.visibility !== "hidden" &&
            Number(style.opacity) > 0
        );
    });

    if (!target) {
        console.warn("Visible cart animation target not found");
        return;
    }

    const icon = target.querySelector("svg");

    if (!icon) {
        console.warn("Cart SVG icon not found");
        return;
    }

    if (!imageUrl || !sourceElement) return;

    const sourceRect = sourceElement.getBoundingClientRect();
    const iconRect = icon.getBoundingClientRect();

    if (!sourceRect.width || !sourceRect.height || !iconRect.width || !iconRect.height) {
        return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animateCart = () => {
        const badge = target.querySelector(".icon-count");

        icon.animate(
            [
                { transform: "scale(1) rotate(0deg)" },
                { transform: "scale(1.3) translateY(-5px) rotate(-8deg)" },
                { transform: "scale(.9) translateY(2px) rotate(5deg)" },
                { transform: "scale(1.12) translateY(-2px) rotate(-3deg)" },
                { transform: "scale(1) rotate(0deg)" },
            ],
            {
                duration: 750,
                easing: "cubic-bezier(.2,.8,.2,1)",
            }
        );

        if (badge) {
            badge.animate(
                [
                    { transform: "scale(1)" },
                    { transform: "scale(1.5)" },
                    { transform: "scale(.9)" },
                    { transform: "scale(1.15)" },
                    { transform: "scale(1)" },
                ],
                {
                    duration: 700,
                    easing: "ease-out",
                }
            );
        }
    };

    if (reducedMotion) {
        animateCart();
        return;
    }

    const width = Math.min(130, Math.max(85, sourceRect.width * 0.58));
    const ratio = sourceRect.width / sourceRect.height;
    const height = Math.min(170, width / ratio);

    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;

    const endX = iconRect.left + iconRect.width / 2;
    const endY = iconRect.top + iconRect.height / 2;

    const dx = endX - startX;
    const dy = endY - startY;

    const flight = document.createElement("div");

    Object.assign(flight.style, {
        position: "fixed",
        left: `${startX}px`,
        top: `${startY}px`,
        width: `${width}px`,
        height: `${height}px`,
        marginLeft: `${-width / 2}px`,
        marginTop: `${-height / 2}px`,
        zIndex: "2147483647",
        pointerEvents: "none",
        overflow: "hidden",
        borderRadius: "10px",
        padding: "3px",
        background: "#fff",
        border: "1px solid rgba(173,139,89,.5)",
        boxShadow: "0 12px 35px rgba(0,0,0,.22)",
        transformOrigin: "center center",
        willChange: "transform, opacity",
    });

    const image = document.createElement("img");

    image.src = imageUrl;
    image.alt = "";
    image.draggable = false;

    Object.assign(image.style, {
        width: "100%",
        height: "100%",
        display: "block",
        objectFit: "cover",
        borderRadius: "7px",
    });

    flight.appendChild(image);
    document.body.appendChild(flight);

    const duration = isMobile
        ? Math.min(4200, Math.max(3200, Number(mobileDuration) || 3600))
        : 3200;

    const lift = isMobile ? 65 : 90;
    const arc = isMobile ? 125 : 155;

    const travel = flight.animate(
        [
            {
                offset: 0,
                transform: "translate3d(0,0,0) scale(1) rotate(0deg)",
                opacity: 1,
            },
            {
                offset: 0.2,
                transform: `translate3d(${dx * 0.15}px,${dy * 0.15 - lift}px,0) scale(1.02) rotate(-5deg)`,
                opacity: 1,
            },
            {
                offset: 0.45,
                transform: `translate3d(${dx * 0.4}px,${dy * 0.4 - arc}px,0) scale(.8) rotate(5deg)`,
                opacity: 1,
            },
            {
                offset: 0.7,
                transform: `translate3d(${dx * 0.7}px,${dy * 0.7 - arc * 0.4}px,0) scale(.5) rotate(-4deg)`,
                opacity: 1,
            },
            {
                offset: 0.9,
                transform: `translate3d(${dx * 0.92}px,${dy * 0.92}px,0) scale(.22) rotate(2deg)`,
                opacity: 1,
            },
            {
                offset: 1,
                transform: `translate3d(${dx}px,${dy}px,0) scale(.02)`,
                opacity: 0,
            },
        ],
        {
            duration,
            easing: "cubic-bezier(.22,.68,.22,1)",
            fill: "forwards",
        }
    );

    travel.onfinish = () => {
        flight.remove();
        animateCart();
    };

    travel.oncancel = () => {
        flight.remove();
    };
}
