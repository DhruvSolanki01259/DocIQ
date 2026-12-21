import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  user: { name: string } | null;
}

const CTASection = ({ user }: CTASectionProps) => {
  return (
    <section className="px-5 pb-20 sm:px-8">
      <div className="mx-auto max-w-7xl rounded-2xl bg-blue-600 px-6 py-14 text-center sm:px-12">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Make your documents work smarter.
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100">
          Bring your documents together and discover a simpler way to find the
          information that matters.
        </p>

        <Link
          href={user ? "/documents" : "/register"}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          {user ? "Open Documents" : "Get Started"}
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
