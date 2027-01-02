// 印刷結果の確認用。PDF の中身を展開し、塗りの色と画像の数を読む（Chromium が出力する形式だけを想定）。
import { inflateSync } from 'node:zlib';

export function readPdf(buffer) {
  const source = buffer.toString('latin1');
  const colors = new Set();
  let images = 0;
  for (const { 1: header, index, 0: all } of source.matchAll(/<<((?:(?!endobj)[\s\S])*?)>>\s*stream\r?\n/g)) {
    if (/\/Subtype \/Image/.test(header)) {
      images += 1;
      continue;
    }
    if (!/\/FlateDecode/.test(header)) continue;
    const start = index + all.length;
    let text;
    try {
      text = inflateSync(buffer.subarray(start, source.indexOf('endstream', start))).toString('latin1');
    } catch {
      continue;
    }
    for (const [, r, g, b] of text.matchAll(/(?:^|\s)([\d.]+) ([\d.]+) ([\d.]+) rg(?=\s)/g)) colors.add([r, g, b].map(Number).join(' '));
  }
  return { images, colors: [...colors].map((c) => c.split(' ').map(Number)), pages: source.match(/\/Type \/Page\b(?!s)/g)?.length ?? 0 };
}
