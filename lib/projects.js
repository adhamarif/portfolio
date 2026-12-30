import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const dir = path.join(process.cwd(), 'content')

export function getProjects() {
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'))
      return { slug: file.replace(/\.md$/, ''), ...data, html: marked.parse(content) }
    })
    .sort((a, b) => a.order - b.order)
}

export function getProject(slug) {
  return getProjects().find((project) => project.slug === slug)
}
