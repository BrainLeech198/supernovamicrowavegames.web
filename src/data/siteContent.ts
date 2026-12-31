export interface StudioProject {
  title: string;
  subtitle?: string;
  status: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  website?: string;
}

export interface StudioMember {
  name: string;
  avatar: string;
  github: string;
  gitee: string;
}

export const featuredProject = {
  title: "Shoreleave",
  subtitle: "上岸休假",
  status: "开发中",
  image: "game-art/shoreleave.webp",
  imageAlt: "Shoreleave 的海岛日落概念图，非游戏实机画面",
  website: "shoreleave/",
} satisfies StudioProject;

export const projects: StudioProject[] = [
  {
    title: "Vertex World",
    subtitle: "一个人，演出一整个世界。",
    status: "Windows 版开发中",
    image: "vertex-world/game.png",
    imageAlt: "Vertex World 的角色与剧情界面",
    website: "vertex-world/",
  },
  {
    title: "Tomeisle Bay",
    subtitle: "跨平台视觉小说创作工具",
    status: "产品构想",
    description: "计划支持剧情编辑、预览和运行，具体功能仍在讨论中。",
  },
];
export const members: StudioMember[] = [
  {
    name: "BrainLeech198",
    avatar: "https://avatars.githubusercontent.com/u/260578826?s=256&v=4",
    github: "https://github.com/BrainLeech198",
    gitee: "https://gitee.com/Mr_BrainLeech",
  },
];
