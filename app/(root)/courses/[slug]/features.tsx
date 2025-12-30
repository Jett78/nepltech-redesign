import React from "react";

const Features = () => {
  return (
    <main className="space-y-6 bg-white p-4 shadow-sm">
      <div>
        <h3 className="font-semibold">
          Course <span> Highlight</span> Features
        </h3>

        <div className="space-y-2 my-4">
          {points.map((point, index) => (
            <div key={index} className="flex items-center ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#5796ec"
                  d="M12 7a5 5 0 1 1-4.995 5.217L7 12l.005-.217A5 5 0 0 1 12 7"
                />
              </svg>
              <p className="text-sm font-medium text-lighttext">
                {point.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold">Eligibity</h3>

        <div className="space-y-2 my-4">
          {points.map((point, index) => (
            <div key={index} className="flex items-center ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#5796ec"
                  d="M12 7a5 5 0 1 1-4.995 5.217L7 12l.005-.217A5 5 0 0 1 12 7"
                />
              </svg>
              <p className="text-sm font-medium text-lighttext">
                {point.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Features;

const points = [
  {
    title: "Introduction of Search and SEO",
  },
  {
    title: "SEO best practices and guidelines",
  },
  {
    title: "On-Page Best Practices",
  },
  {
    title: "Website Analysis",
  },
  {
    title: "Keyword Research and Competitive Analysis",
  },
  {
    title: "SEO Friendly Design and Architecture",
  },
];
