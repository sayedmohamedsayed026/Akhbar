import View from "./view";
import { works } from "../../../data/works";
export function generateStaticParams() { return works.filter((w) => w.type === "documentary").map((w) => ({ slug: w.slug })); }
export default async function Page({ params }) { const { slug } = await params; return <View slug={slug} />; }
