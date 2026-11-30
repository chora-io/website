import { Feed, Publication } from 'opds-ts/v2';
import { getArtifacts } from "utils";

const SITE_URL = process.env.NODE_ENV === "production" ? "https://chora.io" : "http://localhost:3000";

const OPEN_ACCESS = 'http://opds-spec.org/acquisition/open-access';

function getPublications() {
  return [
    ...getArtifacts('specifications').filter(a => a.status === "active"),
  ]
}

export function buildOpds() {
  const feed = new Feed('Chora').addSelfLink('/opds')

  for (const p of getPublications()) {
    feed.addPublication(new Publication(p.id, p.title)
      .setType('http://schema.org/Book')
      .addAuthor(p.author)
      .addSelfLink('/opds/publications/' + p.id)
      .addAcquisition(p.pdf, 'application/pdf', OPEN_ACCESS as any)
      .addAcquisition(p.epub, 'application/epub+zip', OPEN_ACCESS as any)
      .addImage(p.image, 'image/png')
    )
  }

  return feed.toJson({ baseUrl: SITE_URL, prettyPrint: true });
}
