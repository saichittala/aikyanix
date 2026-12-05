import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { SiteFooter } from '../components/Layout';
import { HomePage } from '../pages/HomePage';
import {
  AboutPage,
  ContactPage,
  LegalPage,
  PartnerPage,
  ServicesOverviewPage,
} from '../pages/OverviewPages';
import {
  AiMachineLearningPage,
  AnalyticsBiPlanningPage,
  DataAiDeliveryPage,
  DataEngineeringIntegrationPage,
  DataGovernanceSupportPage,
  DataPlatformsModernizationPage,
  DataStrategyArchitecturePage,
  TechDebtReductionPage,
} from '../pages/ServicePages';
import {
  AiAgentsPage,
  AzureServicesPage,
  DatabricksPage,
  DataAnalyticsPage,
  SapProgramsPage,
  TechnologyOverviewPage,
} from '../pages/TechnologyPages';

const ALL_PAGES = [
  { id: 'home', label: '01_Home', render: () => <HomePage /> },
  { id: 'about', label: '02_About', render: () => <AboutPage /> },
  { id: 'services', label: '03_Services_Overview', render: () => <ServicesOverviewPage /> },
  { id: 'data-ai-delivery', label: '04_Data_AI_Delivery', render: () => <DataAiDeliveryPage /> },
  { id: 'tech-debt-reduction', label: '05_Tech_Debt_Reduction', render: () => <TechDebtReductionPage /> },
  { id: 'data-strategy-architecture', label: '06_Data_Strategy', render: () => <DataStrategyArchitecturePage /> },
  { id: 'data-engineering-integration', label: '07_Data_Engineering', render: () => <DataEngineeringIntegrationPage /> },
  { id: 'data-platforms-cloud-modernization', label: '08_Data_Platforms', render: () => <DataPlatformsModernizationPage /> },
  { id: 'analytics-bi-planning', label: '09_Analytics_BI', render: () => <AnalyticsBiPlanningPage /> },
  { id: 'ai-machine-learning', label: '10_AI_ML', render: () => <AiMachineLearningPage /> },
  { id: 'data-governance-quality-support', label: '11_Governance', render: () => <DataGovernanceSupportPage /> },
  { id: 'technology', label: '12_Technology_Overview', render: () => <TechnologyOverviewPage /> },
  { id: 'sap-programs', label: '13_SAP_Programs', render: () => <SapProgramsPage /> },
  { id: 'databricks', label: '14_Databricks', render: () => <DatabricksPage /> },
  { id: 'azure-services', label: '15_Azure_Services', render: () => <AzureServicesPage /> },
  { id: 'data-analytics', label: '16_PowerBI_Fabric', render: () => <DataAnalyticsPage /> },
  { id: 'ai-agents', label: '17_AI_Agents', render: () => <AiAgentsPage /> },
  { id: 'partner', label: '18_Partner_With_Us', render: () => <PartnerPage /> },
  { id: 'contact', label: '19_Contact', render: () => <ContactPage /> },
  { id: 'legal', label: '20_Privacy_Terms', render: () => <LegalPage /> },
];

function escXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseColor(cssColor: string): { hex: string; opacity: number } | null {
  if (!cssColor || cssColor === 'transparent' || cssColor === 'rgba(0, 0, 0, 0)') return null;
  const m = cssColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m) return null;
  const r = parseInt(m[1], 10);
  const g = parseInt(m[2], 10);
  const b = parseInt(m[3], 10);
  const a = m[4] !== undefined ? parseFloat(m[4]) : 1;
  if (a === 0) return null;
  const hex =
    '#' +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('');
  return { hex, opacity: a };
}

function buildLinearGradientDef(
  bgImage: string,
  gradId: string
): { def: string; ref: string } | null {
  if (!bgImage || bgImage === 'none' || !bgImage.includes('linear-gradient')) return null;
  const lgMatches = bgImage.match(/linear-gradient\([^;]+?\)(?=\s*(?:,|$))/g) || [bgImage];
  const lastLg = lgMatches[lgMatches.length - 1];
  const matches = lastLg.match(/rgba?\([^)]+\)/g);
  if (!matches || matches.length < 2) return null;
  const first = parseColor(matches[0]);
  const last = parseColor(matches[matches.length - 1]);
  if (!first || !last) return null;
  const def = `<linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${first.hex}" stop-opacity="${first.opacity}" /><stop offset="100%" stop-color="${last.hex}" stop-opacity="${last.opacity}" /></linearGradient>`;
  return { def, ref: `url(#${gradId})` };
}

async function inlineLocalImages(container: HTMLElement): Promise<void> {
  const imgs = Array.from(container.querySelectorAll<HTMLImageElement>('img'));
  const cache = new Map<string, string>();

  await Promise.all(
    imgs.map(async (img) => {
      const src = img.getAttribute('src');
      if (!src || src.startsWith('data:')) return;
      if (cache.has(src)) {
        img.setAttribute('src', cache.get(src)!);
        return;
      }
      try {
        const res = await fetch(src);
        const blob = await res.blob();
        const dataUri = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(String(reader.result || ''));
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        if (dataUri) {
          cache.set(src, dataUri);
          img.setAttribute('src', dataUri);
        }
      } catch {
        // Keep original src if fetch fails
      }
    })
  );
}

function serializePageToSvgGroup(
  container: HTMLElement,
  frameName: string,
  offsetX: number,
  defs: string[]
): { groupSvg: string; height: number } {
  const frameRect = container.getBoundingClientRect();
  const out: string[] = [];
  const pageWidth = Math.round(frameRect.width) || 1440;
  const pageHeight = Math.max(Math.round(frameRect.height), 900);
  let gradCounter = 0;

  out.push(
    `<g id="${escXml(frameName)}" transform="translate(${offsetX}, 0)">`,
    `<rect x="0" y="0" width="${pageWidth}" height="${pageHeight}" fill="#f6efe4" />`
  );

  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const rawText = (node.textContent || '').replace(/\s+/g, ' ').trim();
      if (!rawText || !node.parentElement) return;
      const parent = node.parentElement;
      const style = window.getComputedStyle(parent);
      if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) return;

      const range = document.createRange();
      range.selectNodeContents(node);
      const rects = Array.from(range.getClientRects());
      const textColor = parseColor(style.color) || { hex: '#282828', opacity: 1 };
      const fontSize = parseFloat(style.fontSize) || 16;
      const fontWeight = style.fontWeight || '400';

      if (rects.length <= 1) {
        const rect = rects[0] || parent.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const x = Math.round(rect.left - frameRect.left);
        const y = Math.round(rect.top - frameRect.top + fontSize * 0.85);
        out.push(
          `<text x="${x}" y="${y}" fill="${textColor.hex}" fill-opacity="${textColor.opacity}" font-family="Geist, Inter, sans-serif" font-size="${fontSize}" font-weight="${fontWeight}">${escXml(rawText)}</text>`
        );
      } else {
        // Exact browser line-break extraction via DOM Range
        const fullStr = node.textContent || '';
        const lines: { text: string; top: number; left: number }[] = [];
        let lineStart = 0;
        let prevTop: number | null = null;
        let prevLeft = 0;

        for (let i = 1; i <= fullStr.length; i++) {
          const r = document.createRange();
          r.setStart(node, lineStart);
          r.setEnd(node, i);
          const clientRects = r.getClientRects();
          if (clientRects.length > 1) {
            const prevR = document.createRange();
            prevR.setStart(node, lineStart);
            prevR.setEnd(node, i - 1);
            const firstRect = prevR.getClientRects()[0];
            const seg = fullStr.slice(lineStart, i - 1).replace(/\s+/g, ' ').trim();
            if (seg && firstRect) {
              lines.push({
                text: seg,
                top: firstRect.top,
                left: firstRect.left,
              });
            }
            lineStart = i - 1;
            while (lineStart < fullStr.length && /\s/.test(fullStr[lineStart])) {
              lineStart++;
            }
          } else if (clientRects.length === 1) {
            prevTop = clientRects[0].top;
            prevLeft = clientRects[0].left;
          }
        }
        const tail = fullStr.slice(lineStart).replace(/\s+/g, ' ').trim();
        if (tail && prevTop !== null) {
          lines.push({ text: tail, top: prevTop, left: prevLeft });
        }

        for (const ln of lines) {
          const x = Math.round(ln.left - frameRect.left);
          const y = Math.round(ln.top - frameRect.top + fontSize * 0.85);
          out.push(
            `<text x="${x}" y="${y}" fill="${textColor.hex}" fill-opacity="${textColor.opacity}" font-family="Geist, Inter, sans-serif" font-size="${fontSize}" font-weight="${fontWeight}">${escXml(ln.text)}</text>`
          );
        }
      }
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const el = node as HTMLElement;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const x = Math.round(rect.left - frameRect.left);
    const y = Math.round(rect.top - frameRect.top);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);

    if (w > 0 && h > 0) {
      const bg = parseColor(style.backgroundColor);
      const grad = buildLinearGradientDef(style.backgroundImage, `${frameName}_g${gradCounter++}`);
      if (grad) defs.push(grad.def);

      const borderW = parseFloat(style.borderTopWidth) || 0;
      const borderColor = borderW > 0 ? parseColor(style.borderTopColor) : null;
      const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 0, w / 2, h / 2);

      if (bg || grad || borderColor) {
        const fillAttr = grad
          ? `fill="${grad.ref}"`
          : bg
            ? `fill="${bg.hex}" fill-opacity="${bg.opacity}"`
            : 'fill="none"';
        const strokeAttr = borderColor
          ? ` stroke="${borderColor.hex}" stroke-opacity="${borderColor.opacity}" stroke-width="${borderW}"`
          : '';
        const rxAttr = radius > 0 ? ` rx="${Math.round(radius)}"` : '';
        out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}"${rxAttr} ${fillAttr}${strokeAttr} />`);
      }

      if (el.tagName.toLowerCase() === 'svg') {
        const inner = el.innerHTML;
        const stroke = parseColor(style.color)?.hex || '#282828';
        const svgFill = el.getAttribute('fill') || 'none';
        const svgStroke = el.getAttribute('stroke') || stroke;
        const svgStrokeAttr = svgStroke === 'currentColor' ? stroke : svgStroke;
        const sw = el.getAttribute('stroke-width') || '1.8';
        const slc = el.getAttribute('stroke-linecap') || 'round';
        const slj = el.getAttribute('stroke-linejoin') || 'round';
        const elOpacity = parseFloat(style.opacity);
        const vb = (el.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
        let scalePart = '';
        if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) {
          const sx = (w / vb[2]).toFixed(4);
          const sy = (h / vb[3]).toFixed(4);
          scalePart = ` scale(${sx}, ${sy})`;
        }
        const opacityAttr = !Number.isNaN(elOpacity) && elOpacity < 1 ? ` opacity="${elOpacity}"` : '';
        out.push(
          `<g transform="translate(${x}, ${y})${scalePart}"${opacityAttr} fill="${svgFill}" stroke="${svgStrokeAttr}" stroke-width="${sw}" stroke-linecap="${slc}" stroke-linejoin="${slj}">${inner}</g>`
        );
        return;
      }

      if (el.tagName.toLowerCase() === 'img') {
        const img = el as HTMLImageElement;
        const imgSrc = img.getAttribute('src') || img.src;
        out.push(
          `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${escXml(imgSrc)}" preserveAspectRatio="xMidYMid slice" />`
        );
        return;
      }
    }

    for (const child of Array.from(el.childNodes)) {
      walk(child);
    }
  };

  walk(container);
  out.push('</g>');
  return { groupSvg: out.join('\n'), height: pageHeight };
}

function fallbackCopyText(text: string) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  ta.style.top = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  document.execCommand('copy');
  ta.remove();
}

export async function copyAllPagesForFigma(): Promise<number> {
  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.className = 'figma-export-offscreen';
  document.body.appendChild(host);

  const root = createRoot(host);
  try {
    flushSync(() => {
      root.render(
        <div>
          {ALL_PAGES.map((p) => (
            <section key={p.id} className="figma-page-frame" data-figma-frame={p.label}>
              <div className="site">
                <main>{p.render()}</main>
                <SiteFooter />
              </div>
            </section>
          ))}
        </div>
      );
    });

    await new Promise((r) => setTimeout(r, 80));
    await inlineLocalImages(host);

    const frames = Array.from(host.querySelectorAll<HTMLElement>('.figma-page-frame'));
    const defs: string[] = [];
    const groups: string[] = [];
    let maxHeight = 900;
    const gap = 120;
    const frameWidth = 1440;

    frames.forEach((frame, idx) => {
      const label = frame.getAttribute('data-figma-frame') || `Page_${idx + 1}`;
      const { groupSvg, height } = serializePageToSvgGroup(frame, label, idx * (frameWidth + gap), defs);
      groups.push(groupSvg);
      if (height > maxHeight) maxHeight = height;
    });

    const totalWidth = frames.length * frameWidth + Math.max(0, frames.length - 1) * gap;
    const defsBlock = defs.length > 0 ? `<defs>\n${defs.join('\n')}\n</defs>\n` : '';
    const svgOutput = `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${maxHeight}" viewBox="0 0 ${totalWidth} ${maxHeight}">\n${defsBlock}${groups.join('\n')}\n</svg>`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(svgOutput);
      } catch {
        fallbackCopyText(svgOutput);
      }
    } else {
      fallbackCopyText(svgOutput);
    }

    return ALL_PAGES.length;
  } finally {
    root.unmount();
    host.remove();
  }
}
