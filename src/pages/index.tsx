import Layout from "../wrapper/layout";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <Layout>
      <br />
      <br />
      <section className="flex flex-col items-center justify-center text-center px-4 py-20">
        <TypewriterEffect
          className="typewriter-text"
          words={[
            { text: "Plan" },
            { text: "your" },
            { text: "next" },
            { text: "adventure!" },
          ]}
        />
        <br />
        <br />
        <br />
        <p className="mt-4 text-lg text-gray-600 max-w-lg">
          Discover amazing destinations, create unforgettable experiences, and
          make your journey unique.
        </p>

        <Link href={"/login"}>
          {" "}
          <Button className="mt-8 px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition">
            Lets Go
          </Button>
        </Link>
      </section>
    </Layout>
  );
}
