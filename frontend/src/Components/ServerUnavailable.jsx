import { useEffect } from 'react';
import { ServerOff } from 'lucide-react';

export default function ServerUnavailable() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Server is unreachable | SMR Finserv';
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 text-slate-900">
      <section aria-labelledby="server-unavailable-title" className="w-full max-w-lg text-center">
        <p className="mb-10 text-sm font-semibold tracking-widest text-blue-900">SMR FINSERV</p>
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-900">
          <ServerOff aria-hidden="true" size={36} strokeWidth={1.5} />
        </div>
        <h1 id="server-unavailable-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Server is unreachable
        </h1>
      </section>
    </main>
  );
}
