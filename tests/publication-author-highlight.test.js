const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const repoRoot = path.resolve(__dirname, '..');

function createClassList() {
    const classes = new Set();
    return {
        add: (...names) => names.forEach(name => classes.add(name)),
        remove: (...names) => names.forEach(name => classes.delete(name)),
        toggle: (name, force) => {
            if (force === undefined) {
                if (classes.has(name)) {
                    classes.delete(name);
                    return false;
                }
                classes.add(name);
                return true;
            }

            if (force) classes.add(name);
            else classes.delete(name);
            return Boolean(force);
        },
        contains: name => classes.has(name)
    };
}

function createElement(id) {
    return {
        id,
        value: 'all',
        innerHTML: '',
        textContent: '',
        dataset: {},
        listeners: {},
        classList: createClassList(),
        children: [],
        appendChild(child) {
            this.children.push(child);
            return child;
        },
        addEventListener(event, callback) {
            this.listeners[event] = callback;
        },
        querySelectorAll(selector) {
            if (selector === 'svg') {
                return [{ classList: createClassList() }, { classList: createClassList() }];
            }
            return [];
        },
        closest() {
            return null;
        },
        getAttribute() {
            return '';
        }
    };
}

const elements = new Map();
[
    'mobile-menu-button',
    'mobile-menu',
    'research-container',
    'people-container',
    'people-filter-controls',
    'publications-container',
    'news-container',
    'pub-year-filter',
    'pub-area-filter'
].forEach(id => elements.set(id, createElement(id)));

const context = {
    console,
    document: {
        documentElement: { scrollHeight: 1000 },
        addEventListener(event, callback) {
            if (event === 'DOMContentLoaded') callback();
        },
        createElement: tagName => createElement(tagName),
        getElementById: id => elements.get(id) || null,
        querySelectorAll() {
            return [];
        }
    },
    window: {
        innerHeight: 800,
        scrollY: 0,
        location: { hash: '' },
        addEventListener() {},
        setTimeout(callback) {
            callback();
        }
    }
};

vm.createContext(context);

[
    'data/research.js',
    'data/people.js',
    'data/publication.js',
    'data/news.js'
].forEach(file => {
    vm.runInContext(fs.readFileSync(path.join(repoRoot, file), 'utf8'), context, {
        filename: file
    });
});

const publicationsData = vm.runInContext('publicationsData', context);
const privacyImplicationsPapers = publicationsData.filter(
    publication => publication.title === 'Quantifying the Privacy Implications of High-Fidelity Synthetic Network Traffic'
);
assert.strictEqual(
    privacyImplicationsPapers.length,
    1,
    'Expected exactly one Quantifying the Privacy Implications publication'
);
assert.deepStrictEqual(
    {
        year: privacyImplicationsPapers[0].year,
        type: privacyImplicationsPapers[0].type,
        venue: privacyImplicationsPapers[0].venue
    },
    {
        year: 2026,
        type: 'Conference',
        venue: 'ACM IMC 2026'
    },
    'Expected Quantifying the Privacy Implications to be published at ACM IMC 2026'
);

const spiPapers = publicationsData.filter(
    publication => publication.title === 'SPI: Query-Depth-Adaptive Indexing for Streaming RAG in Vector Databases'
);
assert.strictEqual(spiPapers.length, 1, 'Expected exactly one SPI workshop publication');
assert.deepStrictEqual(
    {
        year: spiPapers[0].year,
        type: spiPapers[0].type,
        authors: spiPapers[0].authors,
        venue: spiPapers[0].venue,
        pdf: spiPapers[0].links.pdf
    },
    {
        year: 2026,
        type: 'Workshop',
        authors: 'Dong Liu, Yanxuan Yu, Shinan Liu',
        venue: 'VLDB VecDB 2026',
        pdf: 'https://openreview.net/pdf?id=heBvuxO9vq'
    },
    'Expected SPI to include the supplied VecDB venue and PDF'
);
assert(
    spiPapers[0].area.includes('ml-for-systems'),
    'Expected SPI to appear under ML for Systems'
);

const indexHtml = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
const inlineScript = indexHtml.match(/<script>\s*((?:(?!<script)[\s\S])*?)\s*<\/script>\s*<\/body>/);
assert(inlineScript, 'Expected to find the main inline script in index.html');

vm.runInContext(inlineScript[1], context, { filename: 'index.html inline script' });

const publicationsHtml = elements.get('publications-container').innerHTML;
const newsHtml = elements.get('news-container').innerHTML;

const tabQueryHtml = publicationsHtml.match(/<article id="publication-tabquerybench"[\s\S]*?<\/article>/)[0];
const tabQueryLinks = Array.from(tabQueryHtml.matchAll(/<a href="([^"]+)" class="publication-link"[^>]*>([^<]+)<\/a>/g), match => [match[2], match[1]]);
assert.deepStrictEqual(tabQueryLinks, [
    ['Code', 'https://github.com/TabQueryBench/TabQueryBench'],
    ['Docker', 'https://huggingface.co/datasets/TabQueryBench2026/TabQueryBench/tree/main'],
    ['Blog', 'https://www.rockfish.ai/resources/blogs/beyond-statistical-similarity'],
    ['Adoption', 'https://www.rockfish.ai/resources/blogs/rockfish-achieves-a-third-of-the-gpu-cost-at-greater-fidelity']
]);

const flowwiseHtml = publicationsHtml.match(/<article id="publication-flowwise"[\s\S]*?<\/article>/)[0];
assert.match(flowwiseHtml, /href="https:\/\/github.com\/noise-lab\/FlowWise"[^>]*>Code<\/a>/);
assert.match(flowwiseHtml, /href="https:\/\/github.com\/naisslab\/FlowWise-Rust"[^>]*>Rust Code<\/a>/);
assert.match(publicationsHtml, /href="https:\/\/github.com\/VanTranHong\/IMC-26-privacy-traffic-generator"[^>]*>Code<\/a>/,
    'Existing single-repository Code links should still render');

function assertPreprintPreview(html, papers) {
    const previewCount = 5;
    const preprints = papers.filter(pub => pub.type === 'Preprint');
    const disclosure = html.match(/<details class="preprints-more">([\s\S]*?)<\/details>/);
    if (preprints.length <= previewCount) {
        assert(!disclosure, 'Five or fewer preprints should not have an expand control');
        return;
    }
    assert(disclosure, 'Additional preprints should start in a closed disclosure');
    assert(disclosure[1].includes(`Show ${preprints.length - previewCount} more preprints`));
    const preview = html.slice(0, disclosure.index);
    assert.strictEqual((preview.match(/<article /g) || []).length, previewCount);
    preprints.slice(0, previewCount).forEach(pub => assert(preview.includes(pub.title)));
    preprints.slice(previewCount).forEach(pub => assert(disclosure[1].includes(pub.title)));
    assert.strictEqual((disclosure[1].match(/<article /g) || []).length, preprints.length - previewCount);
    papers.filter(pub => pub.type !== 'Preprint').forEach(pub => {
        assert(html.slice(disclosure.index + disclosure[0].length).includes(pub.title),
            'Published papers should remain outside the disclosure');
    });
}

assertPreprintPreview(publicationsHtml, publicationsData);

const dimoVadHtml = publicationsHtml.match(/<article id="publication-dimo-vad"[\s\S]*?<\/article>/)?.[0];
assert.ok(dimoVadHtml, 'Expected the DiMo-VAD publication entry');
assert.match(dimoVadHtml, /class="publication-venue">AAAI 2027<\/p>/);
assert.match(dimoVadHtml, /publication-author-lab-member[^>]*>Hangcheng Cao<\/strong>/);
assert.match(dimoVadHtml, /publication-author-lab-member[^>]*>Shinan Liu<\/strong>/);


assert(
    newsHtml.startsWith(`
                        <article class="news-item">
                            <p class="news-date">Nov 2026</p>`),
    'Expected the November announcement to appear first'
);
assert(
    newsHtml.includes('Our paper "GhostAccess: Attacking the GPU on the Multi-tenant Cloud via CPU LLC under Unified Memory" is accepted at IEEE/ACM MICRO 2026!'),
    'Expected news to announce the GhostAccess MICRO 2026 acceptance'
);
assert(
    newsHtml.includes('Congratulations to Zihao Dan on this first-authored work'),
    'Expected news to congratulate Zihao for first-authoring GhostAccess'
);
assert(
    newsHtml.includes('GPU workloads can be inferred through a CPU last-level cache side channel under unified memory'),
    'Expected news to summarize the GhostAccess attack'
);
assert(
    !newsHtml.includes('his first paper'),
    'Expected news not to describe GhostAccess as Zihao\'s first paper'
);

assert(
    publicationsHtml.includes('TabQueryBench: A Query-Centric Benchmark for Synthetic Tabular Data'),
    'Expected rendered publications to include TabQueryBench'
);
assert.deepStrictEqual(
    [...publicationsHtml.matchAll(/<article id="publication-([^"]+)"[^>]*class="publication-item preprint">/g)]
        .slice(0, 5).map(match => match[1]),
    ['toolpulse', 'synthetic-network-data-augmentation', 'tracecodec', 'tabquerybench', 'routerweave'],
    'Expected the five featured preprints in priority order'
);
const networksSokHtml = publicationsHtml.match(/<article id="publication-synthetic-network-data-augmentation"[\s\S]*?<\/article>/)?.[0];
assert.ok(networksSokHtml, 'Expected the synthetic network data augmentation preprint');
assert.match(networksSokHtml, /A Systematization of Synthetic Network Data Augmentation/);
assert.ok(networksSokHtml.includes('<p class="publication-venue">In Submission</p>'));
assert.ok(!networksSokHtml.includes('https://arxiv.org/abs/2612.03911'));
assert.ok(networksSokHtml.includes('href="https://arxiv.org/pdf/2612.03911"'));
assert.match(networksSokHtml, /publication-author-lab-member[^>]*>Zerui Chen<\/strong>/);

assert.match(publicationsHtml, /href="https:\/\/github\.com\/naisslab\/routerweave"[^>]*>Code<\/a>/);
assert(
    publicationsHtml.includes('href="https://arxiv.org/pdf/2607.03926"'),
    'Expected rendered publications to include the TabQueryBench arXiv PDF link'
);
assert.match(
    publicationsHtml,
    /<strong class="publication-author-lab-member" title="NAISS Lab member">Shinan Liu<\/strong>/,
    'Expected Shinan Liu to be highlighted as a NAISS Lab member'
);
assert.match(
    publicationsHtml,
    /<strong class="publication-author-lab-member" title="NAISS Lab member">Zihao Dan<\/strong>/,
    'Expected Zihao Dan to be highlighted as a NAISS Lab member'
);
assert.match(
    publicationsHtml,
    /<strong class="publication-author-lab-member" title="NAISS Lab member">Xinchen Zhang<\/strong>/,
    'Expected Xinchen Zhang to be highlighted as a NAISS Lab member'
);
assert.match(
    publicationsHtml,
    /<strong class="publication-author-lab-member" title="NAISS Lab member">Yining Wang\*<\/strong>/,
    'Expected Yining Wang to be highlighted as Doris Wang'
);
assert.doesNotMatch(
    publicationsHtml,
    /publication-author-lab-member[^>]*>Nick Feamster/,
    'Expected non-lab collaborators to remain unhighlighted'
);
assert(
    publicationsHtml.includes('GhostAccess: Attacking the GPU on the Multi-tenant Cloud via CPU LLC under Unified Memory'),
    'Expected rendered publications to include GhostAccess'
);
assert(
    publicationsHtml.includes('SPI: Query-Depth-Adaptive Indexing for Streaming RAG in Vector Databases'),
    'Expected rendered publications to include SPI'
);
assert(
    publicationsHtml.includes('VLDB VecDB 2026'),
    'Expected rendered publications to include the shortened SPI venue'
);
assert(
    publicationsHtml.includes('href="https://openreview.net/pdf?id=heBvuxO9vq"'),
    'Expected rendered publications to link to the SPI PDF'
);
[
    'IEEE/ACM MICRO 2026',
    'ACM IMWUT/UbiComp 2026',
    'ACM SoCC 2026',
    'ACM CoNEXT 2026',
    'ACM CoNEXT 2025',
    'ACM VLDB 2026'
].forEach(venue => {
    assert(
        publicationsHtml.includes(venue),
        `Expected rendered publications to include ${venue}`
    );
});

assert.strictEqual((publicationsHtml.match(/<article /g) || []).length, publicationsData.length,
    'The homepage should retain the complete publication list');
assert.strictEqual((newsHtml.match(/<article /g) || []).length, vm.runInContext('newsData.length', context),
    'The homepage should retain the complete news list');
assert(indexHtml.indexOf('<section id="news"') < indexHtml.indexOf('<section id="people"'));
assert.deepStrictEqual(
    [...indexHtml.matchAll(/<nav\b[\s\S]*?<\/nav>/g)]
        .map(nav => [...nav[0].matchAll(/<a href="#(news|people)"/g)].map(match => match[1])),
    [['news', 'people'], ['news', 'people'], ['news', 'people']],
    'The header, mobile, and footer menus should each put News before People'
);
const newsDisclosure = newsHtml.match(/<details class="news-more">([\s\S]*?)<\/details>/);
assert(newsDisclosure, 'Older news should start in a closed disclosure');
const newsPreview = newsHtml.slice(0, newsDisclosure.index);
const newsItems = vm.runInContext('newsData', context);
assert.strictEqual((newsPreview.match(/<article /g) || []).length, 5);
newsItems.slice(0, 5).forEach(item => assert(newsPreview.includes(item.title)));
newsItems.slice(5).forEach(item => assert(newsDisclosure[1].includes(item.title)));

assert.strictEqual((elements.get('people-container').innerHTML.match(/<img /g) || []).length,
    vm.runInContext('peopleData.length + alumniData.length', context), 'The homepage should retain the complete team');

for (const area of vm.runInContext('researchData', context)) {
    assert(!area.featuredPublications, 'Selected work belongs to individual subtopics');
    for (const subtopic of area.subtopics) {
        assert(subtopic.title && subtopic.featuredPublications.length, 'Each subtopic needs a title and representative work');
        for (const featured of subtopic.featuredPublications) {
            if (!featured.id) {
                assert(featured.url, 'Project entries without a publication id need their own URL');
                assert(elements.get('research-container').innerHTML.includes(`href="${featured.url}"`));
                continue;
            }
            const matches = publicationsData.filter(pub => pub.id === featured.id);
            assert.strictEqual(matches.length, 1, `Featured publication must resolve uniquely: ${featured.id}`);
            assert(matches[0].area.includes(area.id), `Featured publication must belong to ${area.id}`);
            const url = matches[0].links.website || matches[0].links.pdf || `#publication-${featured.id}`;
            assert(elements.get('research-container').innerHTML.includes(`href="${url}"`));
            if (url.startsWith('#')) {
                assert(publicationsHtml.includes(`id="publication-${featured.id}"`), 'Internal paper links need an existing target');
            }
        }
    }
    assert(elements.get('research-container').innerHTML.includes(`data-research-area="${area.id}"`));
    elements.get('pub-year-filter').value = '2017';
    const link = { dataset: { researchArea: area.id } };
    elements.get('research-container').listeners.click({
        target: { closest: selector => selector === '[data-research-area]' ? link : null }
    });
    assert.strictEqual(elements.get('pub-year-filter').value, 'all', 'Research links reset the year filter');
    assert.strictEqual(elements.get('pub-area-filter').value, area.id);
    const filteredHtml = elements.get('publications-container').innerHTML;
    const expected = publicationsData.filter(pub => pub.area.includes(area.id));
    assertPreprintPreview(filteredHtml, expected);
    assert.strictEqual((filteredHtml.match(/<article /g) || []).length, expected.length);
    expected.forEach(pub => assert(filteredHtml.includes(pub.title), `Missing related paper: ${pub.title}`));
}

// Preprint-only and older-year filters retain the preview and handle small result sets.
elements.get('pub-area-filter').value = 'all';
for (const year of ['preprint', '2025', '2017']) {
    elements.get('pub-year-filter').value = year;
    elements.get('pub-year-filter').listeners.change();
    const expected = publicationsData.filter(pub => year === 'preprint' ? pub.type === 'Preprint' : pub.year == year);
    const html = elements.get('publications-container').innerHTML;
    assertPreprintPreview(html, expected);
    assert.strictEqual((html.match(/<article /g) || []).length, expected.length);
}

// A selected paper without a public URL must remain reachable from any filter state.
elements.get('pub-year-filter').value = '2017';
elements.get('pub-area-filter').value = 'cps';
elements.get('research-container').listeners.click({
    target: { closest: selector => selector === '[data-publication-id]'
        ? { dataset: { publicationId: 'ghostaccess' } } : null }
});
assert.strictEqual(elements.get('pub-year-filter').value, 'all');
assert.strictEqual(elements.get('pub-area-filter').value, 'all');
assert(elements.get('publications-container').innerHTML.includes('id="publication-ghostaccess"'));
assert.strictEqual((elements.get('publications-container').innerHTML.match(/<article /g) || []).length, publicationsData.length);

for (const photo of vm.runInContext('[...peopleData, ...alumniData].map(person => person.photo)', context)) {
    assert(fs.existsSync(path.join(repoRoot, photo)), `Missing optimized portrait: ${photo}`);
}
assert(!indexHtml.includes('cdn.tailwindcss.com'));
const joinHtml = fs.readFileSync(path.join(repoRoot, 'join.html'), 'utf8');
assert.strictEqual((indexHtml.match(/href="join\.html"/g) || []).length, 5,
    'The header, mobile menu, hero, footer, and recruiting band should all link to the Join Us page');
for (const asset of ['assets/site.css', 'assets/site.js', 'assets/hero.js']) {
    const version = html => (html.match(new RegExp(`${asset.replace('.', '\\.')}\\?v=([a-f0-9]+)`)) || [])[1];
    assert(version(joinHtml) && version(joinHtml) === version(indexHtml), `join.html should load the current ${asset}`);
}
assert.strictEqual((joinHtml.match(/class="[^"]*only-en/g) || []).length > 0, true);
assert.strictEqual((joinHtml.match(/<section id="/g) || []).length * 2,
    (joinHtml.match(/<h2 class="section-title only-(en|zh)"/g) || []).length,
    'Every Join Us section should have an English and a Chinese title');
assert(fs.existsSync(path.join(repoRoot, 'assets/site.css')));
console.log('Complete homepage lists, research links, publication content, and local assets passed.');
