import { PieceType, Color } from './types';

// Custom designed SVG paths for a premium look
export const PIECE_PATHS: Record<PieceType, string> = {
  p: "M12 2C9.5 2 8 4 8 6C8 7.5 9 8.5 10 9V14H8V16H16V14H14V9C15 8.5 16 7.5 16 6C16 4 14.5 2 12 2ZM9 18V20H15V18H9Z", // Simplified Pawn
  r: "M6 2V6H8V10H6V16H4V18H20V16H18V10H16V6H18V2H14V4H10V2H6ZM9 12H15V14H9V12Z", // Simplified Rook
  n: "M7 2L5 6H8L7 2ZM9 4C8.5 4 8 4.5 8 5L9 8H12L15 6L13 2H11L12 4H9ZM12 8L9 14H6C5 14 4 15 4 16V20H20V16C20 14 17 12 14 12H12V8Z", // Abstract Knight
  b: "M12 2C10 2 9 4 9 6C9 7.5 10 9 11 10V14H9V16H15V14H13V10C14 9 15 7.5 15 6C15 4 14 2 12 2ZM11 4H13V6H11V4ZM10 18V20H14V18H10Z", // Abstract Bishop
  q: "M6 2L8 6L12 2L16 6L18 2L20 8H4L6 2ZM8 10H16V14H18V16H6V14H8V10ZM9 18V20H15V18H9Z", // Abstract Queen
  k: "M12 0V3H9V5H12V8H8V10H16V8H12V5H15V3H12V0ZM8 12V16H6V18H18V16H16V12H8ZM9 18V20H15V18H9Z"  // Abstract King
};

// We will use standard unicode/SVGs for better visual fidelity than my simple paths above 
// Replaced with high quality paths tailored for the "Dramatic" look
export const VECTORS: Record<Color, Record<PieceType, string>> = {
  w: {
    k: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M22.5,11.63 L22.5,6 L27.5,6 L27.5,11.63 C30.28,12.08 32.5,14.38 32.5,17.5 C32.5,21.09 29.59,24 26,24 L24,24 C20.41,24 17.5,21.09 17.5,17.5 C17.5,14.38 19.72,12.08 22.5,11.63 Z M26,24 L24,24 L24,37 L26,37 L26,24 Z M16,37 L34,37 L34,40 L16,40 L16,37 Z M16,40 L34,40 L34,43 L16,43 L16,40 Z M25,2 L25,8 M22,5 L28,5" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#fff" />
      </g>
    `,
    q: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <path d="M16,6 L19,16 L25,6 L31,16 L34,6 L31,27 L19,27 L16,6 Z M19,27 L31,27 L31,31 L19,31 L19,27 Z M16,31 L34,31 L34,35 L16,35 L16,31 Z M16,35 L34,35 L34,40 L16,40 L16,35 Z M9,18 A2,2 0 1,1 13,18 A2,2 0 1,1 9,18 Z M37,18 A2,2 0 1,1 41,18 A2,2 0 1,1 37,18 Z M23,6 A2,2 0 1,1 27,6 A2,2 0 1,1 23,6 Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#fff" />
        <circle cx="25" cy="6" r="2" fill="#fff"/>
        <circle cx="11" cy="18" r="2" fill="#fff"/>
        <circle cx="39" cy="18" r="2" fill="#fff"/>
      </g>
    `,
    r: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M16,6 L34,6 L34,12 L16,12 L16,6 Z M16,12 L34,12 L34,26 L16,26 L16,12 Z M16,26 L34,26 L34,30 L16,30 L16,26 Z M12,30 L38,30 L38,34 L12,34 L12,30 Z M12,34 L38,34 L38,40 L12,40 L12,34 Z M18,6 L22,6 L22,10 L18,10 L18,6 Z M23,6 L27,6 L27,10 L23,10 L23,6 Z M28,6 L32,6 L32,10 L28,10 L28,6 Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#fff" />
      </g>
    `,
    b: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M25,6 C20.58,6 17,9.58 17,14 C17,17.09 18.75,19.74 21.32,21.05 L21.32,27 L28.68,27 L28.68,21.05 C31.25,19.74 33,17.09 33,14 C33,9.58 29.42,6 25,6 Z M22,27 L28,27 L28,31 L22,31 L22,27 Z M18,31 L32,31 L32,35 L18,35 L18,31 Z M18,35 L32,35 L32,40 L18,40 L18,35 Z M25,2 L25,6 M23,4 L27,4" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#fff" />
      </g>
    `,
    n: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <path d="M19,8 C19,8 24.5,9.5 26,16 C27,20.5 23,24 23,24 L23,29 L30,29 L30,34 L15,34 L15,29 C15,29 14,18 20,13 C23,10.5 19,8 19,8 Z M18,13 C18,13 14,14 13,17 C13,17 12,14 15,11 C15,11 15,13 18,13 Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#fff" />
      </g>
    `,
    p: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M25,8 A5,5 0 1,1 25,18 A5,5 0 1,1 25,8 Z M19,18 L31,18 L31,27 L19,27 L19,18 Z M16,27 L34,27 L34,32 L16,32 L16,27 Z M16,32 L34,32 L34,38 L16,38 L16,32 Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#fff" />
      </g>
    `
  },
  b: {
    k: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M22.5,11.63 L22.5,6 L27.5,6 L27.5,11.63 C30.28,12.08 32.5,14.38 32.5,17.5 C32.5,21.09 29.59,24 26,24 L24,24 C20.41,24 17.5,21.09 17.5,17.5 C17.5,14.38 19.72,12.08 22.5,11.63 Z M26,24 L24,24 L24,37 L26,37 L26,24 Z M16,37 L34,37 L34,40 L16,40 L16,37 Z M16,40 L34,40 L34,43 L16,43 L16,40 Z M25,2 L25,8 M22,5 L28,5" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#111" />
      </g>
    `,
    q: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <path d="M16,6 L19,16 L25,6 L31,16 L34,6 L31,27 L19,27 L16,6 Z M19,27 L31,27 L31,31 L19,31 L19,27 Z M16,31 L34,31 L34,35 L16,35 L16,31 Z M16,35 L34,35 L34,40 L16,40 L16,35 Z M9,18 A2,2 0 1,1 13,18 A2,2 0 1,1 9,18 Z M37,18 A2,2 0 1,1 41,18 A2,2 0 1,1 37,18 Z M23,6 A2,2 0 1,1 27,6 A2,2 0 1,1 23,6 Z" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#111" />
      </g>
    `,
    r: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M16,6 L34,6 L34,12 L16,12 L16,6 Z M16,12 L34,12 L34,26 L16,26 L16,12 Z M16,26 L34,26 L34,30 L16,30 L16,26 Z M12,30 L38,30 L38,34 L12,34 L12,30 Z M12,34 L38,34 L38,40 L12,40 L12,34 Z M18,6 L22,6 L22,10 L18,10 L18,6 Z M23,6 L27,6 L27,10 L23,10 L23,6 Z M28,6 L32,6 L32,10 L28,10 L28,6 Z" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#111" />
      </g>
    `,
    b: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M25,6 C20.58,6 17,9.58 17,14 C17,17.09 18.75,19.74 21.32,21.05 L21.32,27 L28.68,27 L28.68,21.05 C31.25,19.74 33,17.09 33,14 C33,9.58 29.42,6 25,6 Z M22,27 L28,27 L28,31 L22,31 L22,27 Z M18,31 L32,31 L32,35 L18,35 L18,31 Z M18,35 L32,35 L32,40 L18,40 L18,35 Z M25,2 L25,6 M23,4 L27,4" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#111" />
      </g>
    `,
    n: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <path d="M19,8 C19,8 24.5,9.5 26,16 C27,20.5 23,24 23,24 L23,29 L30,29 L30,34 L15,34 L15,29 C15,29 14,18 20,13 C23,10.5 19,8 19,8 Z M18,13 C18,13 14,14 13,17 C13,17 12,14 15,11 C15,11 15,13 18,13 Z" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#111" />
      </g>
    `,
    p: `
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
         <path d="M25,8 A5,5 0 1,1 25,18 A5,5 0 1,1 25,8 Z M19,18 L31,18 L31,27 L19,27 L19,18 Z M16,27 L34,27 L34,32 L16,32 L16,27 Z M16,32 L34,32 L34,38 L16,38 L16,32 Z" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="#111" />
      </g>
    `
  }
}