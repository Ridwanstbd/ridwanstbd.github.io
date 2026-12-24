/** Pecah teks per kata. Frasa di antara tanda bintang (`Cek *sendiri*`) memakai huruf aksen. */
export function accentWords(text: string) {
  return text.split("*").flatMap((part, index) =>
    part
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, accent: index % 2 === 1 })),
  );
}
