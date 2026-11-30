export default () => {
    const tocToggle = document.getElementById('toc-toggle') as HTMLButtonElement | null;
    const toc = document.getElementById('table-of-contents');
    if (!tocToggle || !toc) { return; }

    const setOpen = (open: boolean) => {
        toc.hidden = !open;
        tocToggle.setAttribute('aria-expanded', String(open));
        tocToggle.textContent = open ? 'Hide' : 'Show';
    };

    // The table is visible without JavaScript. Once the script runs, collapse it and
    // reveal the button, so the toggle is an enhancement rather than a requirement.
    setOpen(false);
    tocToggle.hidden = false;

    tocToggle.addEventListener('click', () => {
        setOpen(toc.hidden);
    });
};
