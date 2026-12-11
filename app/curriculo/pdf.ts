import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { extractTextItems, type StructuredTextItem } from "unpdf";

export const pdfHref = "/curriculo-jose-herbert.pdf";

type Line = {
  text: string;
  x: number;
  y: number;
  fontSize: number;
};

type Contact = {
  label: string;
  href: string;
  kind: "email" | "phone" | "linkedin" | "github" | "site";
};

type Section = {
  heading: string;
  sidebar?: boolean;
  paragraphs: string[];
};

const headings = new Map<string, { heading: string; sidebar?: boolean }>([
  ["resumo", { heading: "Resumo" }],
  ["perfil profissional", { heading: "Perfil profissional" }],
  ["objetivo", { heading: "Objetivo" }],
  ["experiencia", { heading: "Experiência" }],
  ["experiencia profissional", { heading: "Experiência profissional" }],
  ["experiencia academica", { heading: "Experiência acadêmica" }],
  ["formacao", { heading: "Formação", sidebar: true }],
  ["formacao academica", { heading: "Formação acadêmica", sidebar: true }],
  ["habilidades", { heading: "Habilidades", sidebar: true }],
  ["habilidades tecnicas", { heading: "Habilidades técnicas", sidebar: true }],
  ["competencias", { heading: "Competências", sidebar: true }],
  ["idiomas", { heading: "Idiomas", sidebar: true }],
  ["certificacoes", { heading: "Certificações", sidebar: true }],
  ["projetos", { heading: "Projetos" }],
]);

function headingKey(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/:$/, "");
}

function readRow(items: StructuredTextItem[]): Line {
  const text = items.reduce((line, item, index) => {
    const previous = items[index - 1];
    const gap = previous && item.x - (previous.x + previous.width);
    const separator = gap > 1.4 ? " " : "";
    return line + separator + item.str;
  }, "");

  return {
    text: text.replace(/\s+/g, " ").trim(),
    x: items[0].x,
    y: items[0].y,
    fontSize: Math.max(...items.map((item) => item.fontSize)),
  };
}

function groupRows(items: StructuredTextItem[]) {
  const rows: StructuredTextItem[][] = [];
  // The PDF's drawing order can differ from the order in which it is read.
  for (const item of items.filter(({ str }) => str.trim()).sort((a, b) => b.y - a.y)) {
    const row = rows.at(-1);
    if (row && row[0].y - item.y <= 2) {
      row.push(item);
    } else {
      rows.push([item]);
    }
  }

  return rows.map((row) => row.sort((a, b) => a.x - b.x));
}

function parseContact(text: string): Contact | undefined {
  const email = text.match(/^(?:e-?mail:\s*|mailto:)?([\w.+-]+@[\w.-]+\.[a-z]{2,})$/i)?.[1];
  if (email) return { label: "E-mail", href: `mailto:${email}`, kind: "email" };

  const phone = text.replace(/^(?:telefone|celular|tel):\s*/i, "");
  if (/^\+?[()\d .-]{10,}$/.test(phone)) {
    const digits = phone.replace(/\D/g, "");
    if (!phone.startsWith("+") && (digits.length === 10 || digits.length === 11)) {
      return { label: "Telefone", href: `tel:+55${digits}`, kind: "phone" };
    }
    if (phone.startsWith("+") && digits.length >= 10 && digits.length <= 15) {
      return { label: "Telefone", href: `tel:+${digits}`, kind: "phone" };
    }
  }

  if (!/^(?:https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}(?:[/?#][^\s]*)?$/i.test(text)) return;
  const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  const host = url.hostname.replace(/^www\./i, "");
  if (host === "linkedin.com") return { label: "LinkedIn", href: url.href, kind: "linkedin" };
  if (host === "github.com") return { label: "GitHub", href: url.href, kind: "github" };
  return { label: "Site", href: url.href, kind: "site" };
}

function readHeader(rows: StructuredTextItem[][]) {
  const contacts: Contact[] = [];
  const lines: Line[] = [];

  for (const row of rows) {
    let start = 0;
    // A wider gap separates the contact column from the name on the source layout.
    for (let index = 1; index <= row.length; index += 1) {
      const previous = row[index - 1];
      const next = row[index];
      if (next && next.x - (previous.x + previous.width) < 24) continue;

      const line = readRow(row.slice(start, index));
      const contact = parseContact(line.text);
      if (contact) contacts.push(contact);
      else lines.push(line);
      start = index;
    }
  }

  const nameFontSize = Math.max(0, ...lines.map(({ fontSize }) => fontSize));
  const name = lines.filter(({ fontSize }) => nameFontSize - fontSize < 1);
  const role = lines.filter((line) => !name.includes(line));
  return {
    name: name.map(({ text }) => text).join(" "),
    role: role.map(({ text }) => text).join(" "),
    contacts: contacts.filter((contact, index) => contacts.findIndex(({ href }) => href === contact.href) === index),
  };
}

function readSections(pages: Line[][]) {
  const sections: Section[] = [];
  let current: Section | undefined;

  for (const lines of pages) {
    let previous: Line | undefined;
    for (const line of lines) {
      const known = headings.get(headingKey(line.text));
      const uppercaseHeading = /^[\p{Lu}][\p{Lu}\p{M} &/]{3,39}$/u.test(line.text);
      if (known || (uppercaseHeading && previous && previous.y - line.y > line.fontSize * 1.5)) {
        current = { heading: line.text, ...known, paragraphs: [] };
        sections.push(current);
        previous = undefined;
        continue;
      }

      if (!current) {
        current = { heading: "Conteúdo do currículo", paragraphs: [] };
        sections.push(current);
      }

      const paragraphs = current.paragraphs;
      const paragraph = paragraphs.at(-1);
      const hasLabel = /^[^.!?:]{2,60}:\s/.test(line.text);
      const hasBullet = /^[•●▪‣]\s*/u.test(line.text);
      const changedIndent = previous && Math.abs(previous.x - line.x) > 6 && !paragraph?.includes(":");
      const verticalGap = previous && previous.y - line.y > Math.max(line.fontSize, previous.fontSize) * 1.48;
      const entryEnded = previous && /\b(?:19|20)\d{2}$/.test(previous.text) && /^\p{Lu}/u.test(line.text);

      if (!previous || !paragraph || hasLabel || hasBullet || changedIndent || verticalGap || entryEnded) {
        paragraphs.push(line.text);
      } else {
        paragraphs[paragraphs.length - 1] = `${paragraph} ${line.text}`;
      }
      previous = line;
    }
  }

  return sections;
}

export async function readResume() {
  const pdf = await readFile(join(process.cwd(), "public", pdfHref.slice(1)));
  const { items } = await extractTextItems(new Uint8Array(pdf));
  const pages = items.map(groupRows);
  const firstPage = pages[0] ?? [];
  const firstHeading = firstPage.findIndex((row) => headings.has(headingKey(readRow(row).text)));
  const header = readHeader(firstHeading < 0 ? [] : firstPage.slice(0, firstHeading));
  const content = [firstPage.slice(Math.max(0, firstHeading)), ...pages.slice(1)];
  const sections = readSections(content.map((rows) => rows.map(readRow)));
  return { ...header, sections };
}
