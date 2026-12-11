export const siteBasePath = process.env.GITHUB_PAGES === "true" ? "/Wujing" : "";

export const siteConfig = {
  name: "吴敬悦",
  title: "吴敬悦",
  description: "学习记录、工作记录，以及工作中遇到的问题与解决方案。",
  github: "https://github.com/wutiange/Wujing",
  website: "https://wutiange.github.io/Wujing/",
  author: "吴敬悦",
} as const;
