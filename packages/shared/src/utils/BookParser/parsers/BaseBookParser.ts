import path from 'node:path';
import type { BookChapter } from '../types';

export class BaseBookParser {
  protected filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
  }

  get path() {
    return this.filePath;
  }

  get name() {
    return path.basename(this.filePath, path.extname(this.filePath));
  }

  /**
   * 章节名归一化：去掉行首 Markdown 标题符 # 与首尾空白
   */
  protected normalizeChapterName(name: string): string {
    return name.replace(/^#+\s*/, '').trim();
  }

  /**
   * 过滤重复章节名（保留首次出现的章节，跳过后续同名章节）
   */
  protected dedupeChapters(chapters: BookChapter[]): BookChapter[] {
    const seen = new Set<string>();
    return chapters.filter((chapter) => {
      const key = this.normalizeChapterName(chapter.name);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}
