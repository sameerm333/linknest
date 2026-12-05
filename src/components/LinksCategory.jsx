import { useState } from "react";
const LinksCategory = ({ categoryList = [] }) => {
  const [activeLink, setActiveLink] = useState("");

  const handleLinkClick = (category) => {
    setActiveLink(category);
  };

  return (
    <>
    <nav
      aria-label="Category links"
      className="d-flex flex-nowrap overflow-auto border p-2 p-md-0 flex-lg-wrap"
    >
      {categoryList.map((category, index) => {
        const isActive = activeLink === category;
        const anchorId = encodeURIComponent(category);

        return (
          <a
            key={index}
            href={`#${anchorId}`}
            aria-current={isActive ? "true" : undefined}
            className={`btn btn-outline-primary text-nowrap m-2 ${
              isActive ? "active" : ""
            }`}
            onClick={() => handleLinkClick(category)}
          >
            {category}
          </a>
        );
      })}
    </nav>
    </>
  );
};
export default LinksCategory;