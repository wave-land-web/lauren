/**
 * A name as the last part of an address: "Graduate School" is
 * #graduate-school. Used for About's chapters, by the page (each chapter can
 * be linked to) and by the editor (two chapters can't share a name).
 */
export const anchorOf = (name: string | null | undefined) =>
  (name ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
