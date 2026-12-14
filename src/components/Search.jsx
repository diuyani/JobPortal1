import React from "react";

const Search = () => {
  return (
    <>
      <form className="my-12 mx-4 ">
        <h2 className="font-bold text-3xl">Find your new job today</h2>
      <p className="text-body mb-4">Thousands of jobs in the computer, engineering and technology sectors are waiting for you.</p>

        <label
          for="search"
          className="block mb-2.5 text-sm font-medium text-heading sr-only "
        >
          Search
        </label>
        <div className="relative grid grid-cols-5 gap-2">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-body"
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
                strokeWidth="2"
                d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            type="search"
            id="position-search"
            className=" p-3 ps-9 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body col-span-2"
            placeholder="Search by Position"
            required
          />
          <input
            type="search"
            id="location-search"
            className=" p-3 ps-9 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-sm focus:ring-brand focus:border-brand shadow-xs placeholder:text-body col-span-2 "
            placeholder="Search by Location"
            required
          />
          <button
            type="button"
            className=" text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-sm text-xs px-3 py-1.5 focus:outline-none"
          >
            Search
          </button>
        </div>
      </form>
    </>
  );
};

export default Search;
