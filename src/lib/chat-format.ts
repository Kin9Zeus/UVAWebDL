// Escapa HTML antes de formatear: el texto (del usuario y del modelo) se inyecta con
// dangerouslySetInnerHTML, así que cualquier <, > o comilla debe neutralizarse primero.
function escapeHtml(text: string): string {
  return text
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatText(text: string): string {
  const linkStyle = 'color:var(--color-secondary);text-decoration:underline;word-break:break-all;';
  return escapeHtml(text)
    // 1. Convert markdown links [text](url) → clickable anchor
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
      `<a href="$2" target="_blank" rel="noopener noreferrer" style="${linkStyle}">$1</a>`
    )
    // 2. Bold **text**
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    // 3. Newlines
    .replace(/\n/g, "<br />")
    // 4. Auto-link plain URLs (not already inside href="")
    .replace(
      /(?<!href="|">)(https?:\/\/[^\s<,;]+[^\s<,;.)"\]])/g,
      `<a href="$1" target="_blank" rel="noopener noreferrer" style="${linkStyle}">$1</a>`
    );
}
