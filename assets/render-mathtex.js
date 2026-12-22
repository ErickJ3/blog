const eqns = document.querySelectorAll("script[type='math/tex']");

if (eqns.length > 0) {
    const temmlScript = document.createElement("script");
    temmlScript.src = document.currentScript.dataset.temml;
    temmlScript.onload = () => {
        for (const eqn of eqns) {
            const displayMode = eqn.closest("p") == null;
            eqn.outerHTML = temml.renderToString(eqn.text, { displayMode });
        }
    };
    document.head.append(temmlScript);
}
