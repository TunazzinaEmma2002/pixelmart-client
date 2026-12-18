"use client";
export default function Error({ error, reset }) {
  return <div className="container-x grid min-h-[60vh] place-items-center text-center"><div><h1 className="text-3xl font-extrabold">Something went wrong</h1><p className="mt-2 max-w-md text-muted">{error?.message || "An unexpected error happened."}</p><button onClick={reset} className="btn btn-primary mt-5">Try again</button></div></div>;
}
