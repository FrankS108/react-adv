import { JSX, lazy, LazyExoticComponent } from "react";
import { NoLazy } from "../01-lazyload/pages/NoLazy";

type JSXComponent = () => JSX.Element;

interface Route {
  to: string;
  path: string;
  Component: LazyExoticComponent<JSXComponent> | JSXComponent;
  name: string;
}

const LazyLayout = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyPage1Chunk" */ "../01-lazyload/layout/LazyLayout"
    ),
);
const Lazy2 = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyPage2Chunk" */ "../01-lazyload/pages/LazyPage2"
    ),
);
const Lazy3 = lazy(
  () =>
    import(
      /* webpackChunkName: "LazyPage3Chunck" */ "../01-lazyload/pages/LazyPage3"
    ),
);

export const routes: Route[] = [
  {
    to: "/lazyload/",
    path: "/lazyload/*",
    Component: LazyLayout,
    name: "LazyLayout",
  },
  {
    to: "/no-lazy",
    path: "no-lazy",
    Component: NoLazy,
    name: "No Lazy",
  },
];
