// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkMath from 'remark-math';
import { starlightThemeObsidianConfigSchema } from 'starlight-theme-obsidian/config';
import starlightThemeObsidian from "starlight-theme-obsidian";
import { remarkObsidianLinks } from './src/plugins/remark-obsidian-links.mjs';

const networksPath = '/ai速成/计算机网络';
const movedNetworkNotes = [
	'00-学习路线',
	'01-引言与分层',
	'02-物理层',
	'03-数据链路层',
	'04-mac与局域网',
	'05-网络层与ip地址',
	'06-路由与网络互联',
	'07-传输层',
	'08-应用层',
	'09-公式与考点速查',
	'10-原题与原创练习',
	'11-题目解析',
];

// https://astro.build/config
export default defineConfig({
	site: "https://notes.yiyuemeow.com",
	output: "static",
	redirects: Object.fromEntries(movedNetworkNotes.map((slug) => [
		`${networksPath}/复习资料/${slug}`,
		`${networksPath}/${slug}/`,
	])),
	markdown: {
		processor: unified({
			remarkPlugins: [remarkObsidianLinks, remarkMath],
			rehypePlugins: [rehypeSlug, [rehypeKatex, { throwOnError: false, strict: false }]],
		}),
	},
	integrations: [
		starlight({
			title: 'Notes',
			favicon: '/favicon.png',
			customCss: ['./src/styles/markdown.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/YiYue345' }],
			components: {
				Footer: './src/components/Footer.astro',
				Head: './src/components/Head.astro',
				SocialIcons: './src/components/SocialIcons.astro',
			},
			defaultLocale: "root",
			locales: {
				root: {
					label: "简体中文",
					lang: "zh-CN"
				}
			},
			plugins: [
				starlightThemeObsidian({
					graph: false,
					backlinks: false,
				}),
			],
			sidebar: [
				{
					label: '数学',
					collapsed: true,
					items: [{ autogenerate: { 
						directory: 'math' ,
						collapsed: true,
					} 
				}],
				},
				{
					label: 'Kotlin 与 Android',
					collapsed: true,
					items: [{ 
						autogenerate: { 
							directory: '至于kotlin' ,
							collapsed: true,
						} 
					}],
				},
				{
					label: 'Flutter',
					collapsed: true,
					items: [{ 
						autogenerate: { 
							directory: '用Flutter让你飞起来！' ,
							collapsed: true,
						} 
					}],
				},
				{
					label: 'C++',
					collapsed: true,
					items: [{ 
						autogenerate: { 
							directory: '看看C艹' ,
							collapsed: true,
						} 
					}],
				},
				{
					label: '杂谈',
					collapsed: true,
					items: [{ 
						autogenerate: { 
							directory: '随便写写' ,
							collapsed: true,
						} 
					}],
				},
				{
					label: 'AI 速成的学习资料',
					collapsed: true,
					items: [{
						autogenerate: {
							directory: 'AI速成',
							collapsed: true,
						}
					}],
				},				{
					label: '其他',
					collapsed: true,
					items: [
						{ slug: 'to-do-list' },
						{ slug: '这一天天的' },
					],
				},
			],
		}),
	],
});
