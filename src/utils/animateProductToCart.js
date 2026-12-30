
export function animateProductToCart({
    imageUrl,
    sourceElement,
    mobileDuration = 2400,
}) {
    if (typeof window === "undefined" || !document.body) {
        return;
    }

    // Find the currently visible navbar cart icon.
    const cartTargets = Array.from(
        document.querySelectorAll('[data-cart-target="true"]')
    );

    const target = cartTargets.find((element) => {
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

    if (!target) return;

    const reducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.matchMedia(
        "(max-width: 767px)"
    ).matches;

    // Cart feedback.
    const animateCart = () => {
        const icon = target.querySelector("svg");
        const badge = target.querySelector(
            ".icon-count, .mobile-count"
        );

        const feedbackDuration = isMobile ? 900 : 750;

        if (icon?.animate) {
            icon.animate(
                [
                    { transform: "translateY(0) scale(1) rotate(0)" },
                    { transform: "translateY(-5px) scale(1.12) rotate(-7deg)" },
                    { transform: "translateY(2px) scale(.97) rotate(4deg)" },
                    { transform: "translateY(0) scale(1) rotate(0)" },
                ],
                {
                    duration: feedbackDuration,
                    easing: "cubic-bezier(.22,.7,.25,1)",
                }
            );
        }

        if (badge?.animate) {
            badge.animate(
                [
                    { transform: "scale(1)" },
                    { transform: "scale(1.3)" },
                    { transform: "scale(.94)" },
                    { transform: "scale(1)" },
                ],
                {
                    duration: isMobile ? 800 : 650,
                    easing: "cubic-bezier(.22,.7,.25,1)",
                }
            );
        }

        if (target.animate) {
            target.animate(
                [
                    { boxShadow: "0 0 0 0 rgba(173,139,89,0)" },
                    { boxShadow: "0 0 0 8px rgba(173,139,89,.18)" },
                    { boxShadow: "0 0 0 14px rgba(173,139,89,0)" },
                ],
                {
                    duration: isMobile ? 950 : 800,
                    easing: "ease-out",
                }
            );
        }
    };

    if (
        reducedMotion ||
        !imageUrl ||
        !sourceElement ||
        typeof sourceElement.getBoundingClientRect !== "function"
    ) {
        if (!reducedMotion) animateCart();
        return;
    }

    const sourceRect = sourceElement.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    if (!sourceRect.width || !sourceRect.height) {
        animateCart();
        return;
    }

    // Keep image proportions.
    const imageRatio = sourceRect.width / sourceRect.height;

    let width = Math.min(
        140,
        Math.max(82, sourceRect.width * 0.58)
    );

    let height = width / imageRatio;

    if (height > 180) {
        height = 180;
        width = height * imageRatio;
    }

    const startX =
        sourceRect.left + (sourceRect.width - width) / 2;

    const startY =
        sourceRect.top + (sourceRect.height - height) / 2;

    const startCenterX = startX + width / 2;
    const startCenterY = startY + height / 2;

    const targetCenterX =
        targetRect.left + targetRect.width / 2;

    const targetCenterY =
        targetRect.top + targetRect.height / 2;

    const dx = targetCenterX - startCenterX;
    const dy = targetCenterY - startCenterY;

    // Flying product container.
    const flight = document.createElement("div");

    flight.setAttribute("aria-hidden", "true");

    Object.assign(flight.style, {
        position: "fixed",
        left: `${startX}px`,
        top: `${startY}px`,
        width: `${width}px`,
        height: `${height}px`,
        zIndex: "2147483000",
        pointerEvents: "none",
        overflow: "hidden",
        borderRadius: "12px",
        padding: "3px",
        background: "#fff",
        border: "1px solid rgba(173,139,89,.45)",
        boxShadow: "0 15px 40px rgba(0,0,0,.22)",
        transformOrigin: "center center",
        willChange: "transform, opacity",
        perspective: "1000px",
    });

    // 3D image layer.
    const inner = document.createElement("div");

    Object.assign(inner.style, {
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: "9px",
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
    });

    const image = document.createElement("img");

    image.src = imageUrl;
    image.alt = "";
    image.draggable = false;

    Object.assign(image.style, {
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        borderRadius: "9px",
        backfaceVisibility: "hidden",
    });

    inner.appendChild(image);
    flight.appendChild(inner);

    document.body.appendChild(flight);

    if (typeof flight.animate !== "function") {
        flight.remove();
        animateCart();
        return;
    }

    // Mobile duration is configurable per ProductCard.
    // Desktop remains 1.55 seconds.
    const duration = isMobile
        ? mobileDuration
        : 1550;

    const easing = "cubic-bezier(.22,.68,.22,1)";

    // Gentle 3D product rotation.
    inner.animate(
        [
            {
                transform:
                    "perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)",
            },
            {
                offset: 0.25,
                transform:
                    "perspective(1000px) rotateX(7deg) rotateY(-10deg) rotateZ(-3deg)",
            },
            {
                offset: 0.55,
                transform:
                    "perspective(1000px) rotateX(12deg) rotateY(13deg) rotateZ(3deg)",
            },
            {
                offset: 0.82,
                transform:
                    "perspective(1000px) rotateX(18deg) rotateY(-8deg) rotateZ(-2deg)",
            },
            {
                transform:
                    "perspective(1000px) rotateX(25deg) rotateY(18deg) rotateZ(0deg)",
            },
        ],
        {
            duration,
            easing,
            fill: "forwards",
        }
    );

    // Smooth curved movement toward navbar cart.
    const travel = flight.animate(
        [
            {
                offset: 0,
                transform:
                    "translate3d(0,0,0) scale(1) rotate(0deg)",
                opacity: 1,
            },
            {
                offset: 0.2,
                transform: `
                    translate3d(
                        ${dx * 0.12}px,
                        ${dy * 0.12 - (isMobile ? 45 : 65)}px,
                        20px
                    )
                    scale(.98)
                    rotate(-3deg)
                `,
                opacity: 1,
            },
            {
                offset: 0.52,
                transform: `
                    translate3d(
                        ${dx * 0.48}px,
                        ${dy * 0.48 - (isMobile ? 75 : 105)}px,
                        60px
                    )
                    scale(.70)
                    rotate(4deg)
                `,
                opacity: 1,
            },
            {
                offset: 0.8,
                transform: `
                    translate3d(
                        ${dx * 0.84}px,
                        ${dy * 0.84 - (isMobile ? 25 : 35)}px,
                        90px
                    )
                    scale(.32)
                    rotate(-2deg)
                `,
                opacity: 0.85,
            },
            {
                offset: 1,
                transform: `
                    translate3d(${dx}px, ${dy}px, 120px)
                    scale(.06)
                    rotate(0deg)
                `,
                opacity: 0,
            },
        ],
        {
            duration,
            easing,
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
