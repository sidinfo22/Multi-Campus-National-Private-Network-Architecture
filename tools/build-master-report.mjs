import fs from 'node:fs';
import path from 'node:path';
import { reportContent } from '../src/reportContent.js';
import { pages } from '../src/pages.js';

const root = process.cwd();
const htmlPath = path.join(root, 'multi-campus-national-private-network-master-report.html');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderList(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function renderTable(section) {
  return `
    <table>
      <thead>
        <tr>${section.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join('')}</tr>
      </thead>
      <tbody>
        ${section.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
          .join('')}
      </tbody>
    </table>
  `;
}

function renderCards(items) {
  return `
    <div class="card-grid">
      ${items
        .map(
          (item) => `
            <article class="card">
              <h4>${escapeHtml(item.title)}</h4>
              ${item.body ? `<p>${escapeHtml(item.body)}</p>` : ''}
              ${item.points ? renderList(item.points) : ''}
              ${item.metrics ? renderTable({ columns: ['Metric', 'Score'], rows: item.metrics.map((metric) => [metric.label, `${metric.value}%`]) }) : ''}
            </article>
          `,
        )
        .join('')}
    </div>
  `;
}

function renderTimeline(items) {
  return `
    <ol class="timeline">
      ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
    </ol>
  `;
}

function renderSection(section) {
  let body = '';

  if (section.kind === 'list') body = renderList(section.items);
  if (section.kind === 'table') body = renderTable(section);
  if (section.kind === 'cards' || section.kind === 'split') body = renderCards(section.items);
  if (section.kind === 'timeline') body = renderTimeline(section.items);
  if (section.kind === 'bars') {
    body = renderTable({
      columns: ['Readiness Area', 'Score'],
      rows: section.items.map((item) => [item.label, `${item.value}%`]),
    });
  }

  return `
    <section>
      ${section.kicker ? `<p class="kicker">${escapeHtml(section.kicker)}</p>` : ''}
      <h3>${escapeHtml(section.title)}</h3>
      ${section.lead ? `<p class="lead">${escapeHtml(section.lead)}</p>` : ''}
      ${body}
      ${section.callout ? `<p class="callout">${escapeHtml(section.callout)}</p>` : ''}
    </section>
  `;
}

function renderPage(page, index) {
  const content = reportContent[page.slug];
  return `
    <article class="page-section">
      <p class="section-number">Section ${index + 1}</p>
      <h2>${escapeHtml(content.heroTitle)}</h2>
      <p class="hero-text">${escapeHtml(content.heroText)}</p>
      ${content.heroMeta ? `<p class="meta">${content.heroMeta.map(escapeHtml).join(' | ')}</p>` : ''}
      ${content.stats ? renderTable({ columns: ['Value', 'Meaning'], rows: content.stats.map((item) => [item.value, item.label]) }) : ''}
      ${content.cards ? renderCards(content.cards.map((card) => ({ title: card.title, body: card.text }))) : ''}
      ${content.sections.map(renderSection).join('')}
    </article>
  `;
}

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Summit Care Multi-Campus Private Network Infrastructure Master Report</title>
    <style>
      @page {
        margin: 0.65in;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        color: #000;
        background: #fff;
        font-family: Arial, Helvetica, sans-serif;
        font-size: 10.5pt;
        line-height: 1.45;
      }

      h1,
      h2,
      h3,
      h4,
      p {
        margin-top: 0;
      }

      h1 {
        font-size: 26pt;
        line-height: 1.05;
        margin-bottom: 14pt;
      }

      h2 {
        font-size: 19pt;
        line-height: 1.15;
        border-bottom: 2px solid #000;
        padding-bottom: 7pt;
        margin-bottom: 12pt;
      }

      h3 {
        font-size: 14pt;
        margin-bottom: 7pt;
      }

      h4 {
        font-size: 11.5pt;
        margin-bottom: 5pt;
      }

      section,
      .card,
      table {
        break-inside: avoid;
      }

      .cover {
        min-height: 88vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        border: 3px solid #000;
        padding: 36pt;
        page-break-after: always;
      }

      .cover-subtitle {
        font-size: 13pt;
        max-width: 620pt;
      }

      .cover-meta {
        margin-top: 28pt;
        display: grid;
        gap: 5pt;
        font-weight: 700;
      }

      .page-section {
        page-break-before: always;
      }

      .page-section:first-of-type {
        page-break-before: auto;
      }

      .section-number,
      .kicker,
      .meta {
        font-size: 8.5pt;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-weight: 700;
      }

      .hero-text,
      .lead {
        font-size: 11pt;
      }

      .callout {
        border: 2px solid #000;
        padding: 9pt;
        font-weight: 700;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        margin: 10pt 0 14pt;
      }

      th,
      td {
        border: 1px solid #000;
        padding: 6pt;
        vertical-align: top;
      }

      th {
        background: #eee;
        text-align: left;
      }

      ul,
      ol {
        margin-top: 0;
        padding-left: 18pt;
      }

      li {
        margin-bottom: 4pt;
      }

      .card-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 9pt;
        margin: 10pt 0 14pt;
      }

      .card {
        border: 1px solid #000;
        padding: 9pt;
      }

      .timeline {
        counter-reset: item;
      }

      @media print {
        a {
          color: #000;
          text-decoration: none;
        }
      }
    </style>
  </head>
  <body>
    <main>
      <section class="cover">
        <p class="section-number">Master Project Document</p>
        <h1>Summit Care Multi-Campus Private Network Infrastructure</h1>
        <p class="cover-subtitle">
          Fictional Summit Care Medical Clinic mock blueprint covering Cisco Meraki campus VPNs,
          regional Meraki hubs, Azure VPN Gateway, private campus routing,
          Azure cloud network configuration, master-leaf campus trusts, Entra SSO, operations,
          budget planning, benefits, risks, and validation.
        </p>
        <div class="cover-meta">
          <span>Prepared by: Sidiq Daniel</span>
          <span>Document style: black-and-white master PDF source</span>
          <span>Generated: ${new Date().toLocaleDateString('en-US')}</span>
        </div>
      </section>
      ${pages.map(renderPage).join('')}
    </main>
  </body>
</html>`;

fs.writeFileSync(htmlPath, html);
console.log(htmlPath);
