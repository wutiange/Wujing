export function LostNoteScene() {
  return (
    <svg
      className="not-found-scene"
      viewBox="0 0 520 360"
      role="img"
      aria-labelledby="lost-note-title"
    >
      <title id="lost-note-title">一页笔记沿着虚线轨迹飘向远方</title>
      <g className="not-found-orbit" aria-hidden="true">
        <ellipse cx="327" cy="177" rx="150" ry="76" />
        <ellipse cx="327" cy="177" rx="108" ry="45" />
        <circle cx="438" cy="116" r="11" />
        <circle cx="191" cy="227" r="4" />
      </g>

      <g className="not-found-trail" aria-hidden="true">
        <path d="M78 276c58-42 96-41 139-4 31 27 72 29 105 4" />
        <path d="M250 190c27-21 45-52 57-84" />
        <circle cx="226" cy="219" r="4" />
        <circle cx="315" cy="99" r="3" />
      </g>

      <g className="not-found-sheet" aria-hidden="true">
        <path
          className="not-found-sheet-shadow"
          d="M170 84 354 48l44 236-184 36z"
        />
        <path
          className="not-found-sheet-paper"
          d="M153 70 339 36l43 230-186 36z"
        />
        <path className="not-found-sheet-fold" d="m292 40 41 51-58 11z" />
        <path className="not-found-sheet-line" d="m192 101 83-16" />
        <path className="not-found-sheet-line" d="m199 139 110-21" />
        <path className="not-found-sheet-line" d="m207 177 93-18" />
        <path className="not-found-sheet-line" d="m214 215 72-14" />
        <circle className="not-found-sheet-dot" cx="177" cy="136" r="5" />
        <circle className="not-found-sheet-dot" cx="184" cy="174" r="5" />
        <circle className="not-found-sheet-dot" cx="192" cy="212" r="5" />
        <path className="not-found-bookmark" d="m316 197 25-5 4 49-19-18-14 21z" />
      </g>

      <g className="not-found-pin" aria-hidden="true">
        <path d="M401 226c0 20-28 46-28 46s-28-26-28-46a28 28 0 1 1 56 0Z" />
        <circle cx="373" cy="226" r="9" />
      </g>

      <g className="not-found-stars" aria-hidden="true">
        <path d="m91 112 5 13 13 5-13 5-5 13-5-13-13-5 13-5z" />
        <path d="m436 64 4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        <circle cx="466" cy="245" r="5" />
        <circle cx="112" cy="187" r="4" />
      </g>
    </svg>
  );
}
