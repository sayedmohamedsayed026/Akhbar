import View from "./view";
import { works, showSlug } from "../../../../data/works";
export function generateStaticParams() { return works.filter((w) => w.type === "podcast").map((w) => ({ show: showSlug(w.show), episode: w.slug })); }
export default async function Page({ params }) { const { episode } = await params; return <View slug={episode} />; }
