import { useEffect } from "react";

export const useSubmitAreaObserver = () => {
    useEffect(() => {
        const submitArea = document.querySelector<HTMLElement>(".res-info-form__submit-area");
        const footer = document.getElementById("footer");
        if (!submitArea || !footer) {
            console.warn("useSubmitAreaObserver: 対象要素が見つかりませんでした");
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        submitArea.classList.remove("js-show");
                    } else {
                        submitArea.classList.add("js-show");
                    }
                });
            },
            {
                root: null,
                threshold: 0.1,
            }
        );

        observer.observe(footer);
        return () => {
            observer.disconnect();
        };
    }, []);
};
