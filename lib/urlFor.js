import imageUrlBuilder from "@sanity/image-url";
import { client } from "./sanity.client";

const builder = imageUrlBuilder(client);

function urlFor(source) {
  if (!source?.asset) {
    return null;
  }
  return builder.image(source);
}

export default urlFor;
