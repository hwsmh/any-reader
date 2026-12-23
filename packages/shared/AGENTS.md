# @any-reader/shared

## OVERVIEW
共享服务层，提供数据库(TypeORM)、API 控制器、TTS 语音、本地书籍解析(TXT/EPUB)、WebSocket 支持。

## WHERE TO LOOK
| 功能 | 文件路径 |
|------|----------|
| 应用入口 | `src/app.ts` - createApp 工厂函数 |
| 数据库连接 | `src/data-source.ts` - TypeORM 数据源配置 |
| 路由装饰器 | `src/decorators/controller.ts` - @Controller, @Get, @Post |
| 缓存装饰器 | `src/decorators/cache.ts` - @Cacheable 文件缓存 |
| 书籍解析器 | `src/utils/BookParser/` - TXT/EPUB 解析 |
| TTS 服务 | `src/controller/TTS.ts` - 语音合成接口 |

## KEY MODULES
**实体层**: User, ResourceRule, ResourceHistory, ResourceFavorites, ChapterHistory, RuleExtra
**控制器层**: RuleManager, ResourceRule, Bookshelf, TTS, Config, Cache
**服务层**: ResourceRuleService, ResourceHistoryService, ResourceFavoritesService

## DECORATORS
| 装饰器 | 用途 |
|--------|------|
| `@Controller(path)` | 定义路由前缀 |
| `@Get(path)` / `@Post(path)` | 路由方法 |
| `@Cacheable(options)` | 文件缓存 |

## NOTES
- 数据库支持 SQLite(桌面端) 和 sqljs(浏览器端) 两种模式
- 控制器通过 `mapRoute()` 反射提取元数据，自动注册路由
- 书籍解析支持 TXT(章节识别) 和 EPUB 两种格式
