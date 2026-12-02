export const API_BASE = "https://openlibrary.org";
export const COVERS_BASE = "https://covers.openlibrary.org";
export const LIMIT = 25;

export function getCoverUrl(coverId, size = "M") {

    if (!coverId) {
        return null;
    }
    return `${COVERS_BASE}/b/id/${coverId}-${size}.jpg?default=false`;
}

export function fromSearchDoc(doc) {
    return {
        id: doc.key.replace("/works/", ""),
        title: doc.title,
        author: doc.author_name
            ? doc.author_name.slice(0, 2).join(", ")
            : "Ukjent forfatter",
        year: doc.first_publish_year,
        editions: doc.edition_count,
        subjects: doc.subject ? doc.subject.slice(0, 5) : [],
        coverId: doc.cover_i,
    };
}

export function fromSubjectWork(work) {
      return {
        id: work.key.replace("/works/", ""),
        title: work.title,
        author:
            work.authors && work.authors.length > 0
            ? work.authors
                .slice(0, 2)
                .map((author) => author.name)
                .join(", ")
            : "Ukjent forfatter",
        year: work.first_publish_year,
        editions: work.edition_count,
        subjects: work.subject ? work.subject.slice(0, 5) : [],
        coverId: work.cover_id,
    };
}