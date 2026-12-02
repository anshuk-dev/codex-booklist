import type { ReactNode } from 'react';

interface RichTextProps {
  text: string;
}

function findMatchingDoubleStar(str: string, from: number): number {
  let i = from;
  while (i < str.length) {
    if (str[i] === '`') {
      const endTick = str.indexOf('`', i + 1);
      if (endTick !== -1) {
        i = endTick + 1;
        continue;
      }
    }
    if (str[i] === '*' && str[i + 1] === '*') {
      // Wait: if *** and there is an unclosed * inside [from, i), the first * closes italic and i+1 closes bold!
      if (str[i + 2] === '*') {
        return i + 1;
      }
      return i;
    }
    i++;
  }
  return -1;
}

function findMatchingSingleStar(str: string, from: number): number {
  let i = from;
  while (i < str.length) {
    if (str[i] === '`') {
      const endTick = str.indexOf('`', i + 1);
      if (endTick !== -1) {
        i = endTick + 1;
        continue;
      }
    }
    if (str[i] === '*' && str[i + 1] === '*') {
      // If a **...** inner bold starts here (followed by non-space and not closing ***)
      const nextSpace = str[i + 2];
      if (nextSpace && !/\s/.test(nextSpace)) {
        const closeDouble = str.indexOf('**', i + 2);
        if (closeDouble !== -1) {
          i = closeDouble + 2;
          continue;
        }
      }
      // Otherwise treat the single star at i as closing italic before trailing **
      return i;
    }
    if (str[i] === '*') {
      if (i > from && !/\s/.test(str[i - 1])) {
        return i;
      }
    }
    i++;
  }
  return -1;
}

function parseInline(input: string, keyPrefix = 'rt'): ReactNode[] {
  const nodes: ReactNode[] = [];
  let i = 0;
  let buf = '';
  let partIdx = 0;

  const flush = () => {
    if (buf.length > 0) {
      nodes.push(buf);
      buf = '';
    }
  };

  while (i < input.length) {
    const ch = input[i];

    // 1. Inline code/notation span `...`
    if (ch === '`') {
      const end = input.indexOf('`', i + 1);
      if (end > i + 1) {
        flush();
        nodes.push(
          <code key={`${keyPrefix}-${partIdx++}`} className="rt-code">
            {input.slice(i + 1, end)}
          </code>,
        );
        i = end + 1;
        continue;
      }
    }

    // 2. Bold-italic ***...*** (symmetric open & close ***)
    if (
      ch === '*' &&
      input[i + 1] === '*' &&
      input[i + 2] === '*' &&
      input[i + 3] &&
      !/[\s*]/.test(input[i + 3])
    ) {
      const end = input.indexOf('***', i + 3);
      if (end > i + 3 && !/\s/.test(input[end - 1])) {
        flush();
        const k = `${keyPrefix}-${partIdx++}`;
        nodes.push(
          <strong key={k} className="rt-strong">
            <em className="rt-em">{parseInline(input.slice(i + 3, end), k)}</em>
          </strong>,
        );
        i = end + 3;
        continue;
      }
    }

    // 3. Bold **...**
    if (
      ch === '*' &&
      input[i + 1] === '*' &&
      input[i + 2] &&
      !/[\s*]/.test(input[i + 2])
    ) {
      const end = findMatchingDoubleStar(input, i + 2);
      if (end > i + 2 && !/\s/.test(input[end - 1])) {
        flush();
        const k = `${keyPrefix}-${partIdx++}`;
        nodes.push(
          <strong key={k} className="rt-strong">
            {parseInline(input.slice(i + 2, end), k)}
          </strong>,
        );
        i = end + 2;
        continue;
      }
    }

    // 4. Italic *...*
    if (ch === '*' && input[i + 1] && !/[\s*]/.test(input[i + 1])) {
      const end = findMatchingSingleStar(input, i + 1);
      if (end > i + 1) {
        flush();
        const k = `${keyPrefix}-${partIdx++}`;
        nodes.push(
          <em key={k} className="rt-em">
            {parseInline(input.slice(i + 1, end), k)}
          </em>,
        );
        i = end + 1;
        continue;
      }
    }

    buf += ch;
    i++;
  }

  flush();
  return nodes;
}

export function RichText({ text }: RichTextProps) {
  if (!text) return null;
  if (!/[*`]/.test(text)) {
    return <>{text}</>;
  }
  return <>{parseInline(text)}</>;
}
