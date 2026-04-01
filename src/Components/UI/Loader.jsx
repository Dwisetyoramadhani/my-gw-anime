const Loader = () => {
  return (
    <div className="flex justify-center items-center py-20">
      <svg
        className="size-12 text-lime-600 animate-spin"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path d="M3 12a9 9 0 1 0 18 0" />
        <path d="M6 12a6 6 0 0 0 6 6" />
      </svg>
    </div>
  );
};

export default Loader;