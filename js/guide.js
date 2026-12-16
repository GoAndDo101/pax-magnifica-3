import { element, artwork, rating } from './factions.js';

function link(text, hash) {
    const a = element('a', text);
    a.href = hash;
    return a;
}

// Empty or missing supplemental fields do not produce a section.
function section(title, content, className = '') {
    const items = (Array.isArray(content) ? content : [content])
        .filter(value => typeof value === 'string' && value.trim());
    if (!items.length) return null;
    const panel = element('section', null, `profile-panel ${className}`);
    panel.append(element('h2', title));
    if (Array.isArray(content)) {
        const list = element('ul');
        for (const item of items) list.append(element('li', item));
        panel.append(list);
    } else {
        panel.append(element('p', items[0], 'supplemental-text'));
    }
    return panel;
}

// Keep every original character, inserting figures at paragraph boundaries.
function illustratedGuide(f) {
    const body = element('div', null, 'guide');
    const paragraphs = f.originalGuide.split(/(\r?\n(?:[ \t]*\r?\n)*)/);
    let number = 0;
    for (const part of paragraphs) {
        body.append(document.createTextNode(part));
        if (!part.trim()) continue;
        number++;
        for (const entry of (Array.isArray(f.guideImages) ? f.guideImages : [])) {
            if (!entry || entry.afterParagraph !== number || typeof entry.image !== 'string' || !entry.image.trim()) continue;
            const figure = element('figure', null, 'guide-image ' + (entry.alignment === 'right' ? 'right' : 'left'));
            const img = new Image();
            img.alt = entry.alt || f.name + ' character illustration';
            img.loading = 'lazy';
            img.onerror = () => figure.remove();
            figure.append(img);
            body.append(figure);
            img.src = entry.image;
        }
    }
    return body;
}

export function guide(factions, index) {
    const f = factions[index];
    const root = element('section', null, 'profile');
    root.style.setProperty('--accent', /^#[0-9a-f]{6}$/i.test(f.themeColor || '') ? f.themeColor : '#c5a467');
    root.append(link('← Back to Gallery', '#gallery'));

    const header = element('div', null, 'profile-header');
    const details = element('div', null, 'profile-details');
    details.append(element('h1', f.name), rating(f));
    if (f.classification?.trim()) details.append(element('p', f.classification, 'classification'));
    if (f.ratingBlurb?.trim()) details.append(element('p', f.ratingBlurb, 'muted'));
    header.append(artwork(f), details);
    root.append(header);

    const qualities = element('div', null, 'qualities');
    for (const panel of [section('Pros', f.pros, 'pros'), section('Cons', f.cons, 'cons')]) {
        if (panel) qualities.append(panel);
    }
    if (qualities.children.length) root.append(qualities);

    // Preserve the original text, including its rating and paragraph breaks.
    if (f.originalGuide?.trim()) {
        root.append(element('h2', 'The Dating Guide'), illustratedGuide(f));
    }
    for (const panel of [section('Lore & Background', f.loreTidbits),
        section('How to Date Them', f.datingTips), section('Additional Ratings', f.additionalRatings)]) {
        if (panel) root.append(panel);
    }

    const nav = element('nav');
    nav.setAttribute('aria-label', 'Faction navigation');
    if (index > 0) nav.append(link('← ' + factions[index - 1].name, '#faction/' + factions[index - 1].id));
    if (index < factions.length - 1) nav.append(link(factions[index + 1].name + ' →', '#faction/' + factions[index + 1].id));
    root.append(nav);
    return root;
}
