import { Suspense } from "react";
import View from "./view";
export default function Page() { return <Suspense fallback={<div className="wrap" style={{ padding: 40 }} />}><View /></Suspense>; }
