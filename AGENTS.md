# Edit Notes
after changes, don't build site
- try visit if need: http://192.168.212.100:8500

## Development

When starting the dev server, use background mode:

```
pct exec 301 -- bash -lc "cd '$PWD'; astro dev --host --port 8500 --background"
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## New Pages
在 src/data/topics.ts 注册新专题并新建页面即可自动挂载到分类

## src/data/topics.ts
编号规则：(类别10/20/30/...) + (子项1-9)

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
