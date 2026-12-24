/** Jeda animasi kartu berjajar. Berulang tiap baris supaya kartu bawah tidak menunggu lama. */
export function stagger(index: number, columns = 3) {
  return (index % columns) * 0.09;
}
