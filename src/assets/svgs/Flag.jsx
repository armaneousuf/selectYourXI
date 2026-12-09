export function Flag(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
    >
      <title>flag</title>
      <path
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M4 15c6-3 10 3 16 0V4C14 7 10 1 4 4Zm0 0v6"
      />
    </svg>
  );
}

export default Flag;
