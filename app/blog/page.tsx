import Link from 'next/link';

// Interface for WordPress Post (simplified)
interface Post {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  slug: string;
  date: string;
  _embedded?: {
      'wp:featuredmedia'?: Array<{ source_url: string }>;
  };
}

// Mock data until API URL is provided
const MOCK_POSTS: Post[] = [
  {
    id: 1,
    title: { rendered: "Importancia de la adopción responsable" },
    excerpt: { rendered: "<p>Adoptar una mascota es un compromiso de por vida. Descubre por qué es tan importante...</p>" },
    slug: "importancia-adopcion",
    date: "2023-10-25T10:00:00",
  },
  {
    id: 2,
    title: { rendered: "Cuidados básicos para tu perro" },
    excerpt: { rendered: "<p>Aprende los cuidados esenciales que tu perro necesita para estar sano y feliz...</p>" },
    slug: "cuidados-basicos-perro",
    date: "2023-10-20T10:00:00",
  },
  {
    id: 3,
    title: { rendered: "Cómo ayudar a los refugios locales" },
    excerpt: { rendered: "<p>No necesitas adoptar para ayudar. Hay muchas formas de apoyar a los refugios de tu comunidad...</p>" },
    slug: "ayudar-refugios",
    date: "2023-10-15T10:00:00",
  },
];

async function getPosts(): Promise<Post[]> {
  // TODO: Replace with actual WordPress API call
  // const res = await fetch('https://YOUR_WORDPRESS_SITE/wp-json/wp/v2/posts?_embed');
  // if (!res.ok) {
  //   throw new Error('Failed to fetch posts');
  // }
  // return res.json();
  
  return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_POSTS), 100);
  });
}

export default async function Blog() {
  const posts = await getPosts();

  return (
    <div className="bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Nuestro Blog
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Noticias, consejos e historias sobre el mundo animal.
          </p>
        </div>
        <div className="mt-12 grid gap-5 max-w-lg mx-auto lg:grid-cols-3 lg:max-w-none">
          {posts.map((post) => (
            <div key={post.id} className="flex flex-col rounded-lg shadow-lg overflow-hidden dark:bg-gray-800">
              <div className="flex-shrink-0">
                {/* Placeholder for Featured Image */}
                <div className="h-48 w-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-gray-500">
                    [Imagen Destacada]
                </div>
              </div>
              <div className="flex-1 bg-white dark:bg-gray-800 p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-primary">
                    <a href="#" className="hover:underline">
                      Artículo
                    </a>
                  </p>
                  <a href={`/blog/${post.slug}`} className="block mt-2">
                    <p className="text-xl font-semibold text-gray-900 dark:text-white">
                      {post.title.rendered}
                    </p>
                    <div 
                        className="mt-3 text-base text-gray-500 dark:text-gray-400"
                        dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                    />
                  </a>
                </div>
                <div className="mt-6 flex items-center">
                  <div className="flex-shrink-0">
                    <span className="sr-only">Autor</span>
                     <div className="h-10 w-10 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      <a href="#" className="hover:underline">
                        Equipo Animal Voices
                      </a>
                    </p>
                    <div className="flex space-x-1 text-sm text-gray-500 dark:text-gray-400">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString()}
                      </time>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
