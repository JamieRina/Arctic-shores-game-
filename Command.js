(() => {
    if (typeof window.restoreLockSpeed === "function") {
        window.restoreLockSpeed();
    }
// speed = 0.25 you can change this to 0.1 to make it even easier 
    const originalRAF = window.requestAnimationFrame;
    const originalNow = Date.now;
    const speed = 0.25;

    let start = null;

    window.requestAnimationFrame = function (callback) {
        const source = callback.toString();

        if (!source.includes("Date.now()") ||
            !source.includes("setAttribute")) {
            return originalRAF.call(window, callback);
        }

        return originalRAF.call(window, timestamp => {
            if (start === null) start = originalNow();

            Date.now = () =>
                start + (originalNow() - start) * speed;

            try {
                callback(timestamp);
            } finally {
                Date.now = originalNow;
            }
        });
    };

    window.restoreLockSpeed = () => {
        window.requestAnimationFrame = originalRAF;
        Date.now = originalNow;
    };

    console.log("Lock speed override: 25%");
})();
