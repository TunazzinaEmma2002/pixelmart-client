export default function Loading() {
  return <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading"><div className="grid grid-cols-2 gap-1.5 animate-pulse"><i className="h-5 w-5 rounded bg-indigo" /><i className="h-5 w-5 rounded bg-lime" /><i className="h-5 w-5 rounded bg-coral" /><i className="h-5 w-5 rounded bg-white" /></div></div>;
}
