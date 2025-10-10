
import { BookOpen, Heart, Users, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-brown-900 rounded-full mb-4">
            <BookOpen className="w-8 h-8 text-cream-50" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-brown-900 mb-4">
            About The Reading Circle
          </h1>
          <p className="text-brown-700 text-lg leading-relaxed">
            Where literature brings us together
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="font-serif text-2xl font-bold text-brown-900 mb-4">Our Mission</h2>
          <p className="text-brown-700 leading-relaxed mb-4">
            The Reading Circle is dedicated to fostering a love of diverse, thought-provoking literature 
            that challenges perspectives and sparks meaningful conversations. We believe that books have 
            the power to connect people, bridge differences, and deepen our understanding of ourselves 
            and the world around us.
          </p>
          <p className="text-brown-700 leading-relaxed">
            Our carefully curated collection spans genres, time periods, and cultural perspectives, 
            ensuring that every reader finds something that resonates while also discovering new 
            viewpoints and experiences through the written word.
          </p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <ValueCard
            icon={<Heart className="w-7 h-7" />}
            title="Thoughtful Selection"
            description="Every book in our collection is chosen for its literary merit, discussion potential, and ability to illuminate the human experience."
          />
          <ValueCard
            icon={<Users className="w-7 h-7" />}
            title="Community Focused"
            description="Reading is better together. We provide the tools and questions to make your book club discussions meaningful and engaging."
          />
          <ValueCard
            icon={<Sparkles className="w-7 h-7" />}
            title="Diverse Voices"
            description="From contemporary fiction to timeless classics, memoirs to thrillers, our collection celebrates diverse authors and perspectives."
          />
          <ValueCard
            icon={<BookOpen className="w-7 h-7" />}
            title="Deep Engagement"
            description="We go beyond plot summaries, offering discussion questions that encourage critical thinking and personal reflection."
          />
        </div>

        {/* What We Offer */}
        <div className="bg-brown-100 rounded-lg shadow-md p-8 mb-8">
          <h2 className="font-serif text-2xl font-bold text-brown-900 mb-6">What We Offer</h2>
          <ul className="space-y-4">
            <OfferItem
              title="Curated Book Collection"
              description="Twelve exceptional books across multiple genres, each selected for its discussion potential"
            />
            <OfferItem
              title="In-Depth Information"
              description="Detailed descriptions, author information, and context to enrich your reading experience"
            />
            <OfferItem
              title="Discussion Questions"
              description="Thoughtfully crafted questions for each book to guide meaningful conversations"
            />
            <OfferItem
              title="Genre Diversity"
              description="From historical fiction to memoir, mystery to literary classics, ensuring varied reading experiences"
            />
          </ul>
        </div>

        {/* Philosophy */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="font-serif text-2xl font-bold text-brown-900 mb-4">Our Philosophy</h2>
          <p className="text-brown-700 leading-relaxed mb-4">
            We believe that the best book club selections are those that stay with you long after 
            you've turned the final page. Books that make you question your assumptions, empathize 
            with unfamiliar experiences, and see the world through new eyes.
          </p>
          <p className="text-brown-700 leading-relaxed mb-4">
            Great literature doesn't just entertain—it challenges, inspires, and transforms. It gives 
            us language for experiences we've had but couldn't articulate, and windows into lives we'll 
            never live but can come to understand.
          </p>
          <p className="text-brown-700 leading-relaxed">
            Whether you're reading alone or discussing with a group, we hope The Reading Circle helps 
            you discover books that matter, conversations that matter, and connections that matter.
          </p>
        </div>
      </div>
    </div>
  );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all">
      <div className="text-accent mb-3">{icon}</div>
      <h3 className="font-serif text-lg font-bold text-brown-900 mb-2">{title ?? "Value"}</h3>
      <p className="text-brown-700 text-sm leading-relaxed">{description ?? "Description"}</p>
    </div>
  );
}

function OfferItem({ title, description }: { title: string; description: string }) {
  return (
    <li className="flex gap-3">
      <div className="flex-shrink-0 w-2 h-2 bg-accent rounded-full mt-2"></div>
      <div>
        <h4 className="font-sans font-semibold text-brown-900 mb-1">{title ?? "Offer"}</h4>
        <p className="text-brown-700 text-sm">{description ?? "Description"}</p>
      </div>
    </li>
  );
}
