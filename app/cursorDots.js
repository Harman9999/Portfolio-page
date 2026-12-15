"use client";

import { useEffect } from "react";

export default function CursorDots(){
    useEffect(() => {
        const moveCursor = (e) => {
            document.documentElement.style.setProperty(
                "--mouse-x", `${e.clientX}px`
            );

            document.documentElement.style.setProperty(
                "--mouse-y", `${e.clientY}px`
            );
        };

        window.addEventListener("pointermove", moveCursor);

        return () => {
            window.removeEventListener("pointermove", moveCursor);
        };
    }, []);

    return <div className="cursor-dots" aria-hidden="true" />;
}