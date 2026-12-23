import { promises as fs } from 'node:fs';
import iconv from 'iconv-lite';
import chardet from 'chardet';
import type { BookChapter, IBookParser } from '../types';
import { BaseBookParser } from './BaseBookParser';

export default class TXTBookParser extends BaseBookParser implements IBookParser {
  /** 章节正则 (支持 Markdown 标题格式 # ~ ######) */
  private chapterPattern =
    /^#{0,6}\s*第\s{0,4}[\d〇零一二两三四五六七八九十百千万壹贰叁肆伍陆柒捌玖拾佰仟]+?\s{0,4}(?:章|节(?!课)|卷|页|集|部|篇(?!张)).{0,40}$/;

  private async _getText(filePath: string): Promise<string> {
    const sourceFile = await fs.readFile(filePath);
    const encoding = chardet.detect(sourceFile as Uint8Array);
    const text = iconv.decode(sourceFile, encoding as string);
    return text;
  }

  async getChapter(): Promise<BookChapter[]> {
    const text = await this._getText(this.filePath);
    const lines = text.split(/\r*\n|\r/);
    const result: BookChapter[] = [];
    let firstText: string = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (this.chapterPattern.test(line)) {
        if (result.length === 0 && firstText) {
          result.push({
            name: firstText,
            chapterPath: '0',
            filePath: this.filePath
          });
        }

        result.push({
          name: line,
          chapterPath: i.toString(),
          filePath: this.filePath
        });
      }

      if (!firstText && line) firstText = line;
    }

    if (result.length) return Promise.resolve(this.dedupeChapters(result));

    return Promise.resolve([
      {
        name: '正文',
        chapterPath: '',
        filePath: this.filePath
      }
    ]);
  }

  async getContent(chapterPath: string): Promise<string[]> {
    const text = await this._getText(this.filePath);
    const lines = text.split(/\r*\n|\r/);
    if (chapterPath === '') return Promise.resolve([text]);
    const result = [];
    const chapterName = this.normalizeChapterName(lines[+chapterPath] || '');

    for (let i = +chapterPath + 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (this.chapterPattern.test(line)) {
        // 与当前章节同名的重复标题行：跳过标题继续读正文，避免内容为空
        if (this.normalizeChapterName(line) === chapterName) continue;
        break;
      }

      line && result.push(line);
    }
    return Promise.resolve(result);
  }
}
