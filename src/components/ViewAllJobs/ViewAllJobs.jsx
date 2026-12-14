import React from "react";

const ViewAllJobs = () => {
  const jobs = {
    posts: [
      {
        postId: 1,
        postProfile: "Java Developer",
        postDesc: "Need to work on ORM, Spring, Web, AOP, REST API",
        reqExperience: 3,
        postTechStack: ["Java", "Spring", "Hibernate"],
      },
      {
        postId: 2,
        postProfile: "R Developer",
        postDesc: "Need to work on ORM, Spring, Web, AOP, REST API",
        reqExperience: 3,
        postTechStack: ["Java", "Spring", "Hibernate"],
      },
      {
        postId: 3,
        postProfile: "Ts Developer",
        postDesc: "Need to work on ORM, Spring, Web, AOP, REST API",
        reqExperience: 3,
        postTechStack: ["Java", "Spring", "Hibernate"],
      },
    ],
  };
  return (
    <>
      <div className="posts grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {jobs.posts.map((job) => {
          return (
            <div key={job.postId} className="bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs m-4">
              <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">
                {job.postProfile}
              </h5>
              <p className="text-body mb-6">{job.reqExperience} years of experience required</p>
              <p className="text-body mb-6">{job.postDesc}</p>
              {job.postTechStack.map((tech, index) => (
                <span key={index} className="inline-block bg-neutral-secondary-medium text-heading text-xs font-medium mr-2 px-2.5 py-0.5 rounded-sm mb-2">
                  {tech}
                </span>
              ))}
              <a
                href="#"
                className="inline-flex items-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
              >
                Read more
                <svg
                  className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 12H5m14 0-4 4m4-4-4-4"
                  />
                </svg>
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ViewAllJobs;
