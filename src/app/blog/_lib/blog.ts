import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIRECTORY = path.join(process.cwd(), "public", "blog");

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  date: string;
  modifiedDate: string;
  author: string;
  tags: string[];
  contentHtml: string;
  thumbnailUrl?: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  date: string;
  modifiedDate: string;
  author: string;
  tags: string[];
  thumbnailUrl?: string;
}

const DEFAULT_AUTHOR = "MomentsBase 팀";

function getModifiedDate(dataModifiedDate: unknown, filePath: string): string {
  if (dataModifiedDate instanceof Date) {
    return dataModifiedDate.toISOString();
  }

  if (typeof dataModifiedDate === "string" && dataModifiedDate.trim()) {
    const parsedDate = new Date(dataModifiedDate.trim());
    if (!Number.isNaN(parsedDate.getTime())) {
      return parsedDate.toISOString();
    }
  }

  return fs.statSync(filePath).mtime.toISOString();
}

function getDescription(dataDescription: unknown, content: string): string {
  if (typeof dataDescription === "string" && dataDescription.trim()) {
    return dataDescription.trim();
  }

  const plainText = content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`~\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return plainText.length > 155
    ? `${plainText.slice(0, 152).trimEnd()}...`
    : plainText;
}

function getTags(dataTags: unknown): string[] {
  if (Array.isArray(dataTags)) {
    return dataTags
      .map(String)
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  if (typeof dataTags === "string") {
    return dataTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
}

function getOptionalText(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

/**
 * 포스트의 썸네일 이미지(main.png)가 존재하면 URL을 반환합니다.
 */
function getThumbnailUrl(slug: string): string | undefined {
  const mainImgPath = path.join(BLOG_DIRECTORY, slug, "main.png");
  if (fs.existsSync(mainImgPath)) {
    const version = Math.trunc(fs.statSync(mainImgPath).mtimeMs);
    return `/blog/${slug}/main.png?v=${version}`;
  }
  return undefined;
}

/**
 * 날짜 문자열을 반환합니다.
 * frontmatter에 date가 없으면 파일 수정 일시(mtime)를 YYYY-MM-DD 형태로 사용합니다.
 */
function getValidDate(dataDate: unknown, filePath: string): string {
  if (dataDate) {
    if (dataDate instanceof Date) {
      return dataDate.toISOString().split("T")[0];
    }
    const str = String(dataDate).trim();
    if (str) return str;
  }

  try {
    const stat = fs.statSync(filePath);
    return stat.mtime.toISOString().split("T")[0];
  } catch {
    return new Date().toISOString().split("T")[0];
  }
}

/**
 * 주어진 경로의 마크다운 파일을 파싱하여 BlogPost 객체로 변환합니다.
 */
async function parseMarkdownPost(
  filePath: string,
  slug: string,
): Promise<BlogPost> {
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  // 연속된 빈 줄(엔터 여러 번)을 사용자가 의도한 만큼 여백으로 보존
  const processedContent = content
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, (match) => {
      const extraLines = match.length - 2;
      return "\n\n" + '<div class="h-6"></div>\n\n'.repeat(extraLines);
    });

  const contentHtml = await marked.parse(processedContent, {
    breaks: true,
    gfm: true,
  });

  let title = data.title;
  if (!title) {
    const match = content.match(/^#\s+(.*)$/m);
    title = match ? match[1].trim() : slug;
  }

  const date = getValidDate(data.date, filePath);
  const modifiedDate = getModifiedDate(data.modifiedDate, filePath);
  const thumbnailUrl = getThumbnailUrl(slug);
  const description = getDescription(data.description, content);
  const tags = getTags(data.tags);
  const keywords = getTags(data.keywords);

  return {
    slug,
    title: title || slug,
    description,
    seoTitle: getOptionalText(data.seoTitle, title || slug),
    seoDescription: getOptionalText(data.seoDescription, description),
    keywords: keywords.length ? keywords : tags,
    date,
    modifiedDate,
    author: typeof data.author === "string" ? data.author : DEFAULT_AUTHOR,
    tags,
    contentHtml,
    thumbnailUrl,
  };
}

/**
 * 특정 slug의 포스트를 가져옵니다.
 * 우선순위:
 * 1. public/blog/{slug}/post.md (폴더 기반)
 * 2. public/blog/{slug}.md (단일 파일 기반)
 */
export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  if (!fs.existsSync(BLOG_DIRECTORY)) {
    return null;
  }

  const safeSlug = path.basename(slug);

  // 1. 폴더 기반 마크다운: public/blog/{slug}/post.md
  const folderMdPath = path.join(BLOG_DIRECTORY, safeSlug, "post.md");
  if (fs.existsSync(folderMdPath)) {
    return await parseMarkdownPost(folderMdPath, safeSlug);
  }

  // 2. 단일 파일 마크다운: public/blog/{slug}.md
  const fileMdPath = path.join(BLOG_DIRECTORY, `${safeSlug}.md`);
  if (fs.existsSync(fileMdPath)) {
    return await parseMarkdownPost(fileMdPath, safeSlug);
  }

  return null;
}

/**
 * public/blog 내의 모든 포스트 메타데이터 목록을 가져옵니다.
 */
export async function getAllBlogPosts(): Promise<BlogPostMeta[]> {
  if (!fs.existsSync(BLOG_DIRECTORY)) {
    return [];
  }

  const entries = fs.readdirSync(BLOG_DIRECTORY, { withFileTypes: true });
  const postsMap = new Map<string, BlogPostMeta>();

  for (const entry of entries) {
    const slug = entry.name;

    // 디렉토리 구조 검사 (e.g. public/blog/test/post.md)
    if (entry.isDirectory()) {
      const folderMd = path.join(BLOG_DIRECTORY, slug, "post.md");
      if (fs.existsSync(folderMd)) {
        const fileContents = fs.readFileSync(folderMd, "utf8");
        const { data, content } = matter(fileContents);

        let title = data.title;
        if (!title) {
          const match = content.match(/^#\s+(.*)$/m);
          title = match ? match[1].trim() : slug;
        }

        const date = getValidDate(data.date, folderMd);
        const modifiedDate = getModifiedDate(data.modifiedDate, folderMd);
        const thumbnailUrl = getThumbnailUrl(slug);
        const description = getDescription(data.description, content);
        const tags = getTags(data.tags);
        const keywords = getTags(data.keywords);

        postsMap.set(slug, {
          slug,
          title: title || slug,
          description,
          seoTitle: getOptionalText(data.seoTitle, title || slug),
          seoDescription: getOptionalText(data.seoDescription, description),
          keywords: keywords.length ? keywords : tags,
          date,
          modifiedDate,
          author:
            typeof data.author === "string" ? data.author : DEFAULT_AUTHOR,
          tags,
          thumbnailUrl,
        });
      }
      continue;
    }

    // 단일 파일 구조 검사 (e.g. public/blog/notice.md)
    if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      const fileSlug = path.basename(entry.name, ext);

      if (ext === ".md" && !postsMap.has(fileSlug)) {
        const fullPath = path.join(BLOG_DIRECTORY, entry.name);
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const { data, content } = matter(fileContents);

        let title = data.title;
        if (!title) {
          const match = content.match(/^#\s+(.*)$/m);
          title = match ? match[1].trim() : fileSlug;
        }

        const date = getValidDate(data.date, fullPath);
        const modifiedDate = getModifiedDate(data.modifiedDate, fullPath);
        const thumbnailUrl = getThumbnailUrl(fileSlug);
        const description = getDescription(data.description, content);
        const tags = getTags(data.tags);
        const keywords = getTags(data.keywords);

        postsMap.set(fileSlug, {
          slug: fileSlug,
          title: title || fileSlug,
          description,
          seoTitle: getOptionalText(data.seoTitle, title || fileSlug),
          seoDescription: getOptionalText(data.seoDescription, description),
          keywords: keywords.length ? keywords : tags,
          date,
          modifiedDate,
          author:
            typeof data.author === "string" ? data.author : DEFAULT_AUTHOR,
          tags,
          thumbnailUrl,
        });
      }
    }
  }

  const posts = Array.from(postsMap.values());
  return posts.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}
