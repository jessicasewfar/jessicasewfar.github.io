import MarkdownIt from "markdown-it";
import { basePath } from "./base-path";

// Same engine and options as Eleventy (markdown-it, HTML allowed), so posts render
// the same on both sites. HTML is allowed because posts are written by Jessica
// through Pages CMS or Git, never by visitors.
const md = new MarkdownIt({ html: true });

export const renderMarkdown = (src: string) => md.render(src).replace(/(href|src)="\/(?!\/)/g, `$1="${basePath}/`);
