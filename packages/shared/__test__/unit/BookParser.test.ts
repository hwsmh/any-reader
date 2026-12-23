import { promises as fs } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { afterAll, describe, expect, it } from 'vitest';
import TXTBookParser from '../../src/utils/BookParser/parsers/TXTBookParser';

const tmpFile = path.join(os.tmpdir(), `any-reader-dedupe-${Date.now()}.txt`);

async function writeTmp(content: string) {
  await fs.writeFile(tmpFile, content, 'utf-8');
}

afterAll(async () => {
  await fs.rm(tmpFile, { force: true });
});

describe('TXTBookParser 重复章节名过滤', () => {
  it('过滤同名章节，保留首次出现', async () => {
    await writeTmp(
      [
        '满级悟性',
        '第1章 满级悟性',
        '正文内容一',
        '第2章 初入江湖',
        '正文内容二',
        '第1章 满级悟性',
        '正文内容三'
      ].join('\r\n')
    );

    const parser = new TXTBookParser(tmpFile);
    const chapters = await parser.getChapter();

    expect(chapters.map((c) => c.name)).toEqual(['满级悟性', '第1章 满级悟性', '第2章 初入江湖']);
    // 首次出现的章节保留其原始行号，内容定位不受影响
    expect(chapters[1].chapterPath).toBe('1');
  });

  it('忽略 Markdown 标题符与空白差异的同名章节', async () => {
    await writeTmp(['# 第1章 满级悟性', '内容', '第1章 满级悟性', '内容'].join('\n'));

    const parser = new TXTBookParser(tmpFile);
    const chapters = await parser.getChapter();

    expect(chapters.map((c) => c.name)).toEqual(['# 第1章 满级悟性']);
  });

  it('无章节标题时回退为单章正文', async () => {
    await writeTmp(['这是一本没有章节标题的书', '只有正文'].join('\n'));

    const parser = new TXTBookParser(tmpFile);
    const chapters = await parser.getChapter();

    expect(chapters).toHaveLength(1);
    expect(chapters[0].name).toBe('正文');
  });

  it('同名标题行之间的正文不会被丢失', async () => {
    await writeTmp(['第1章 满级悟性', '内容一', '第1章 满级悟性', '内容二'].join('\n'));

    const parser = new TXTBookParser(tmpFile);
    const content = await parser.getContent('0');

    expect(content).toEqual(['内容一', '内容二']);
  });

  it('跳过紧邻的重复章节标题行，正常读取正文', async () => {
    await writeTmp(['第1章 满级悟性', '　　第1章 满级悟性', '　　正文内容', '第2章 初入江湖', '内容二'].join('\n'));

    const parser = new TXTBookParser(tmpFile);
    const chapters = await parser.getChapter();

    expect(chapters.map((c) => c.name)).toEqual(['第1章 满级悟性', '第2章 初入江湖']);
    expect(await parser.getContent('0')).toEqual(['正文内容']);
  });

  it('兼容 \\r\\r\\n 换行符并按章节正确分页', async () => {
    await writeTmp(
      ['', '第一章 四合院', '正文一第一段', '正文一第二段', '第二章 截胡', '正文二第一段', '第三章 爆发', '正文三'].join(
        '\r\r\n'
      )
    );

    const parser = new TXTBookParser(tmpFile);
    const chapters = await parser.getChapter();

    expect(chapters.map((c) => c.name)).toEqual(['第一章 四合院', '第二章 截胡', '第三章 爆发']);
    expect(await parser.getContent(chapters[0].chapterPath)).toEqual(['正文一第一段', '正文一第二段']);
    expect(await parser.getContent(chapters[1].chapterPath)).toEqual(['正文二第一段']);
    expect(await parser.getContent(chapters[2].chapterPath)).toEqual(['正文三']);
  });

  it('章节标题行包含首尾空白时也能正常断章', async () => {
    await writeTmp(['第一章 开始', '内容一', '  第二章 推进  ', '内容二'].join('\n'));

    const parser = new TXTBookParser(tmpFile);
    const chapters = await parser.getChapter();

    expect(chapters.map((c) => c.name)).toEqual(['第一章 开始', '第二章 推进']);
    expect(await parser.getContent(chapters[0].chapterPath)).toEqual(['内容一']);
    expect(await parser.getContent(chapters[1].chapterPath)).toEqual(['内容二']);
  });
});
