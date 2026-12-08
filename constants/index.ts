export const APP_NAME =
  process.env.NEXT_PUBLIC_APP_NAME || "Nepal Tech Innovations";
export const APP_DESCRIPTION =
  process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
  "Modern ecommerce store built with nextjs";
export const SERVER_URL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  "https://lacosmetic.manpowerdemo.xyz/v1";

export const navdata = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About Us",
    path: "/about",
  },
  {
    name: "Services",
    path: "/services",
  },

  {
    name: "Courses",
    path: "/courses",
  },
  {
    name: "Portfolio",
    path: "/portfolio",
  },
  {
    name: "Career",
    path: "/career",
  },
  {
    name: "Blogs",
    path: "/blogs",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

// Courses is commented out of the navbar for now. The /courses page and the
// footer quick link stay live; only the top navigation hides it.
// const coursesNavbarItem = {
//   name: "Courses",
//   path: "/courses",
// };
export const navbarNavData = navdata.filter((item) => item.path !== "/courses");
