import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ArticleClientWrapper from './ArticleClientWrapper';
import { blogPosts } from '@/data/blogData';
import { Calendar, Clock, User, ArrowLeft, ShieldCheck, Tag, Share2, Award, Building2 } from 'lucide-react';

// Dynamic Server-Side Metadata for Google SEO Page 1 Optimization
export async function generateMetadata({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Article Not Found | Nexus International Exports',
      description: 'The requested B2B export guide was not found.'
    };
  }

  const pageUrl = `https://www.nexusexports.in/blog/${post.slug}`;

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords.join(', '),
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: pageUrl,
      siteName: 'Nexus International Exports',
      images: [
        {
          url: `https://www.nexusexports.in${post.image}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: 'en_US',
      type: 'article',
      publishedTime: post.publishDate,
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [`https://www.nexusexports.in${post.image}`],
    },
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function ArticlePage({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  // Schema.org JSON-LD Structured Data for Google Rich Snippets
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.metaDescription,
    'image': [`https://www.nexusexports.in${post.image}`],
    'datePublished': post.publishDate,
    'author': {
      '@type': 'Person',
      'name': post.author,
      'jobTitle': post.authorRole,
      'worksFor': {
        '@type': 'Organization',
        'name': 'Nexus International Exports'
      }
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'Nexus International Exports',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://www.nexusexports.in/icon.png'
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://www.nexusexports.in/blog/${post.slug}`
    },
    'keywords': post.keywords.join(', ')
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.nexusexports.in'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Blog',
        'item': 'https://www.nexusexports.in/blog'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': post.title,
        'item': `https://www.nexusexports.in/blog/${post.slug}`
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans antialiased">
      {/* Inject Rich Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ArticleClientWrapper post={post} relatedPosts={relatedPosts} />
    </div>
  );
}
