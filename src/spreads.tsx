import type { ReactNode } from "react";
import NotFound from "./pages/NotFound.tsx";
import { chapters } from "./data/chapters.ts";

// Allows adding / reordering tabs easily
const chapterAt = (path: string) =>
  chapters.findIndex((chapter) => chapter.path === path);

export type Spread = {
  path: string;
  chapter: number;
  title: string;
  left: ReactNode;
  right: ReactNode;
};

// Turns a link into what the book should show
export function getSpread(pathname: string): Spread {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/") {
    return {
      path,
      chapter: chapterAt("/"),
      title: "Lucas Filla",
      left: <p>My photo</p>,
      right: <p>My intro</p>,
    };
  }

  if (path === "/about") {
    return {
      path,
      chapter: chapterAt("/about"),
      title: "About | Lucas Filla",
      left: <p>About me</p>,
      right: <p>My experience</p>,
    };
  }

  if (path === "/projects") {
    return {
      path,
      chapter: chapterAt("/projects"),
      title: "Projects | Lucas Filla",
      left: <p>My project list</p>,
      right: <p>One project</p>,
    };
  }

  if (path === "/blog") {
    return {
      path,
      chapter: chapterAt("/blog"),
      title: "Blog | Lucas Filla",
      left: <p>Latest Blog</p>,
      right: <p>Past Blogs</p>,
    };
  }

  return {
    path,
    chapter: chapterAt("/"),
    title: "Page not found | Lucas Filla",
    left: null,
    right: <NotFound />,
  };
}
